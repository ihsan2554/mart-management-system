<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$product_id = (int)($input['product_id'] ?? 0);
$quantity = (int)($input['quantity'] ?? 0);
$reason = trim($input['reason'] ?? 'Manual removal');

if ($product_id <= 0 || $quantity <= 0) send_error("Product and a positive quantity are required.");

mysqli_begin_transaction($conn);
try {
    $pStmt = mysqli_prepare($conn, "SELECT quantity FROM products WHERE id = ? FOR UPDATE");
    mysqli_stmt_bind_param($pStmt, "i", $product_id);
    mysqli_stmt_execute($pStmt);
    $product = mysqli_stmt_get_result($pStmt)->fetch_assoc();
    if (!$product) throw new Exception("Product not found.");
    if ($product['quantity'] < $quantity) throw new Exception("Cannot remove more stock than is available.");

    $newQty = $product['quantity'] - $quantity;
    $upd = mysqli_prepare($conn, "UPDATE products SET quantity = ? WHERE id = ?");
    mysqli_stmt_bind_param($upd, "ii", $newQty, $product_id);
    mysqli_stmt_execute($upd);

    $negQty = -$quantity;
    $hist = mysqli_prepare($conn, "INSERT INTO inventory_history (product_id, previous_quantity, quantity_changed, new_quantity, action_type, performed_by) VALUES (?,?,?,?,'Stock Out',?)");
    mysqli_stmt_bind_param($hist, "iiiii", $product_id, $product['quantity'], $negQty, $newQty, $_SESSION['user_id']);
    mysqli_stmt_execute($hist);

    mysqli_commit($conn);
    send_success("Stock removed successfully.", ["new_quantity" => $newQty]);
} catch (Exception $e) {
    mysqli_rollback($conn);
    send_error($e->getMessage(), 400);
}
