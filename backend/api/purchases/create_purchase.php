<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') send_error("Invalid request method.", 405);

$input = get_json_input();
$supplier_id = !empty($input['supplier_id']) ? (int)$input['supplier_id'] : null;
$items = $input['items'] ?? []; // [{product_id, quantity, purchase_price}]
$payment_status = $input['payment_status'] ?? 'Unpaid';
$notes = trim($input['notes'] ?? '');

if (empty($items) || !is_array($items)) send_error("At least one purchase item is required.");
if (!$supplier_id) send_error("Supplier is required.");

mysqli_begin_transaction($conn);
try {
    $total = 0;
    $validated = [];
    foreach ($items as $item) {
        $pid = (int)$item['product_id'];
        $qty = (int)$item['quantity'];
        $price = (float)$item['purchase_price'];
        if ($qty <= 0 || $price < 0) throw new Exception("Invalid quantity or price in purchase items.");

        $pStmt = mysqli_prepare($conn, "SELECT id, product_name FROM products WHERE id = ?");
        mysqli_stmt_bind_param($pStmt, "i", $pid);
        mysqli_stmt_execute($pStmt);
        $product = mysqli_stmt_get_result($pStmt)->fetch_assoc();
        if (!$product) throw new Exception("A product in the order no longer exists.");

        $lineTotal = $qty * $price;
        $total += $lineTotal;
        $validated[] = ["product_id" => $pid, "quantity" => $qty, "price" => $price, "total" => $lineTotal];
    }

    $purchaseNumber = "PO-" . date('Ymd') . '-' . strtoupper(substr(uniqid(), -6));

    $stmt = mysqli_prepare($conn, "INSERT INTO purchases (purchase_number, supplier_id, total_amount, payment_status, order_status, created_by) VALUES (?,?,?,?, 'Pending', ?)");
    mysqli_stmt_bind_param($stmt, "sidsi", $purchaseNumber, $supplier_id, $total, $payment_status, $_SESSION['user_id']);
    mysqli_stmt_execute($stmt);
    $purchaseId = mysqli_insert_id($conn);

    foreach ($validated as $v) {
        $itemStmt = mysqli_prepare($conn, "INSERT INTO purchase_items (purchase_id, product_id, quantity, purchase_price, total) VALUES (?,?,?,?,?)");
        mysqli_stmt_bind_param($itemStmt, "iiidd", $purchaseId, $v['product_id'], $v['quantity'], $v['price'], $v['total']);
        mysqli_stmt_execute($itemStmt);
    }

    mysqli_commit($conn);
    send_success("Purchase order created successfully.", ["id" => $purchaseId, "purchase_number" => $purchaseNumber]);
} catch (Exception $e) {
    mysqli_rollback($conn);
    send_error($e->getMessage(), 400);
}
