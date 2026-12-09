<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_error("Invalid request method.", 405);
}

$input = get_json_input();
$items = $input['items'] ?? [];               // [{product_id, quantity, price}]
$customer_id = !empty($input['customer_id']) ? (int)$input['customer_id'] : null;
$discount = (float)($input['discount'] ?? 0);
$payment_method = $input['payment_method'] ?? 'Cash';

if (empty($items) || !is_array($items)) {
    send_error("Cart is empty.");
}

// Resolve employee id from logged-in user
$empStmt = mysqli_prepare($conn, "SELECT id FROM employees WHERE user_id = ? LIMIT 1");
mysqli_stmt_bind_param($empStmt, "i", $_SESSION['user_id']);
mysqli_stmt_execute($empStmt);
$empRow = mysqli_stmt_get_result($empStmt)->fetch_assoc();
$employee_id = $empRow['id'] ?? null;

mysqli_begin_transaction($conn);

try {
    $subtotal = 0;
    $validated = [];

    foreach ($items as $item) {
        $pid = (int)$item['product_id'];
        $qty = (int)$item['quantity'];
        if ($qty <= 0) throw new Exception("Invalid quantity for a cart item.");

        $pStmt = mysqli_prepare($conn, "SELECT id, product_name, selling_price, quantity, minimum_stock FROM products WHERE id = ? FOR UPDATE");
        mysqli_stmt_bind_param($pStmt, "i", $pid);
        mysqli_stmt_execute($pStmt);
        $product = mysqli_stmt_get_result($pStmt)->fetch_assoc();

        if (!$product) throw new Exception("A product in the cart no longer exists.");
        if ($product['quantity'] < $qty) {
            throw new Exception("Insufficient stock available for " . $product['product_name'] . ".");
        }

        $price = (float)$product['selling_price'];
        $lineTotal = $price * $qty;
        $subtotal += $lineTotal;

        $validated[] = [
            "product_id" => $pid,
            "quantity" => $qty,
            "price" => $price,
            "total" => $lineTotal,
            "previous_quantity" => $product['quantity'],
            "minimum_stock" => $product['minimum_stock'],
            "product_name" => $product['product_name']
        ];
    }

    // Tax rate from settings
    $taxRow = mysqli_fetch_assoc(mysqli_query($conn, "SELECT tax_rate, invoice_prefix FROM settings LIMIT 1"));
    $taxRate = $taxRow ? (float)$taxRow['tax_rate'] : 0;
    $prefix = $taxRow['invoice_prefix'] ?? 'INV-';

    $afterDiscount = max($subtotal - $discount, 0);
    $tax = round($afterDiscount * ($taxRate / 100), 2);
    $grandTotal = round($afterDiscount + $tax, 2);

    $invoiceNumber = $prefix . date('Ymd') . '-' . strtoupper(substr(uniqid(), -6));

    $saleStmt = mysqli_prepare($conn, "INSERT INTO sales (invoice_number, customer_id, employee_id, subtotal, discount, tax, grand_total, payment_method) VALUES (?,?,?,?,?,?,?,?)");
    mysqli_stmt_bind_param($saleStmt, "siidddds", $invoiceNumber, $customer_id, $employee_id, $subtotal, $discount, $tax, $grandTotal, $payment_method);
    mysqli_stmt_execute($saleStmt);
    $saleId = mysqli_insert_id($conn);

    foreach ($validated as $v) {
        // Insert sale item
        $itemStmt = mysqli_prepare($conn, "INSERT INTO sale_items (sale_id, product_id, quantity, price, total) VALUES (?,?,?,?,?)");
        mysqli_stmt_bind_param($itemStmt, "iiidd", $saleId, $v['product_id'], $v['quantity'], $v['price'], $v['total']);
        mysqli_stmt_execute($itemStmt);

        // Reduce stock
        $newQty = $v['previous_quantity'] - $v['quantity'];
        $updStmt = mysqli_prepare($conn, "UPDATE products SET quantity = ? WHERE id = ?");
        mysqli_stmt_bind_param($updStmt, "ii", $newQty, $v['product_id']);
        mysqli_stmt_execute($updStmt);

        // Inventory history
        $histStmt = mysqli_prepare($conn, "INSERT INTO inventory_history (product_id, previous_quantity, quantity_changed, new_quantity, action_type, reference_id, performed_by) VALUES (?,?,?,?,'Sale',?,?)");
        $negQty = -$v['quantity'];
        mysqli_stmt_bind_param($histStmt, "iiiiii", $v['product_id'], $v['previous_quantity'], $negQty, $newQty, $saleId, $_SESSION['user_id']);
        mysqli_stmt_execute($histStmt);

        // Notifications for low/out of stock
        if ($newQty === 0) {
            $notif = mysqli_prepare($conn, "INSERT INTO notifications (user_id, title, message, type) VALUES (?,?,?, 'Out Of Stock')");
            $title = "Out of Stock";
            $msg = $v['product_name'] . " is now unavailable.";
            mysqli_stmt_bind_param($notif, "iss", $_SESSION['user_id'], $title, $msg);
            mysqli_stmt_execute($notif);
        } elseif ($newQty <= $v['minimum_stock']) {
            $notif = mysqli_prepare($conn, "INSERT INTO notifications (user_id, title, message, type) VALUES (?,?,?, 'Low Stock')");
            $title = "Low Stock Alert";
            $msg = $v['product_name'] . " stock is below minimum level.";
            mysqli_stmt_bind_param($notif, "iss", $_SESSION['user_id'], $title, $msg);
            mysqli_stmt_execute($notif);
        }
    }

    mysqli_commit($conn);

    send_success("Sale completed successfully.", [
        "sale_id" => $saleId,
        "invoice_number" => $invoiceNumber,
        "subtotal" => $subtotal,
        "discount" => $discount,
        "tax" => $tax,
        "grand_total" => $grandTotal
    ]);

} catch (Exception $e) {
    mysqli_rollback($conn);
    send_error($e->getMessage(), 400);
}
