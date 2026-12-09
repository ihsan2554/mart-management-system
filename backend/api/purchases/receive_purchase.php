<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$id = (int)($input['id'] ?? 0);
if ($id <= 0) send_error("Purchase id is required.");

mysqli_begin_transaction($conn);
try {
    $pStmt = mysqli_prepare($conn, "SELECT order_status FROM purchases WHERE id = ? FOR UPDATE");
    mysqli_stmt_bind_param($pStmt, "i", $id);
    mysqli_stmt_execute($pStmt);
    $purchase = mysqli_stmt_get_result($pStmt)->fetch_assoc();
    if (!$purchase) throw new Exception("Purchase not found.");
    if ($purchase['order_status'] === 'Received') throw new Exception("This purchase has already been received.");
    if ($purchase['order_status'] === 'Cancelled') throw new Exception("Cannot receive a cancelled purchase.");

    $itemsStmt = mysqli_prepare($conn, "SELECT product_id, quantity FROM purchase_items WHERE purchase_id = ?");
    mysqli_stmt_bind_param($itemsStmt, "i", $id);
    mysqli_stmt_execute($itemsStmt);
    $items = mysqli_stmt_get_result($itemsStmt)->fetch_all(MYSQLI_ASSOC);

    foreach ($items as $item) {
        $prodStmt = mysqli_prepare($conn, "SELECT quantity FROM products WHERE id = ? FOR UPDATE");
        mysqli_stmt_bind_param($prodStmt, "i", $item['product_id']);
        mysqli_stmt_execute($prodStmt);
        $product = mysqli_stmt_get_result($prodStmt)->fetch_assoc();

        $newQty = $product['quantity'] + $item['quantity'];
        $updStmt = mysqli_prepare($conn, "UPDATE products SET quantity = ? WHERE id = ?");
        mysqli_stmt_bind_param($updStmt, "ii", $newQty, $item['product_id']);
        mysqli_stmt_execute($updStmt);

        $histStmt = mysqli_prepare($conn, "INSERT INTO inventory_history (product_id, previous_quantity, quantity_changed, new_quantity, action_type, reference_id, performed_by) VALUES (?,?,?,?,'Purchase',?,?)");
        mysqli_stmt_bind_param($histStmt, "iiiiii", $item['product_id'], $product['quantity'], $item['quantity'], $newQty, $id, $_SESSION['user_id']);
        mysqli_stmt_execute($histStmt);
    }

    $updPurchase = mysqli_prepare($conn, "UPDATE purchases SET order_status = 'Received' WHERE id = ?");
    mysqli_stmt_bind_param($updPurchase, "i", $id);
    mysqli_stmt_execute($updPurchase);

    $notif = mysqli_prepare($conn, "INSERT INTO notifications (user_id, title, message, type) VALUES (?, 'Purchase Received', 'A purchase order has been received and stock updated.', 'Purchase')");
    mysqli_stmt_bind_param($notif, "i", $_SESSION['user_id']);
    mysqli_stmt_execute($notif);

    mysqli_commit($conn);
    send_success("Purchase received and stock updated successfully.");
} catch (Exception $e) {
    mysqli_rollback($conn);
    send_error($e->getMessage(), 400);
}
