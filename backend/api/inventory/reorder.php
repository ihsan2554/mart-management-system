<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$product_id = (int)($input['product_id'] ?? 0);
if ($product_id <= 0) send_error("Product id is required.");

$pStmt = mysqli_prepare($conn, "SELECT quantity, minimum_stock, supplier_id, product_name FROM products WHERE id = ?");
mysqli_stmt_bind_param($pStmt, "i", $product_id);
mysqli_stmt_execute($pStmt);
$product = mysqli_stmt_get_result($pStmt)->fetch_assoc();
if (!$product) send_error("Product not found.", 404);

$suggested = max(($product['minimum_stock'] * 2) - $product['quantity'], $product['minimum_stock']);

$stmt = mysqli_prepare($conn, "INSERT INTO reorder_requests (product_id, supplier_id, requested_quantity, created_by) VALUES (?,?,?,?)");
mysqli_stmt_bind_param($stmt, "iiii", $product_id, $product['supplier_id'], $suggested, $_SESSION['user_id']);

if (mysqli_stmt_execute($stmt)) {
    $notif = mysqli_prepare($conn, "INSERT INTO notifications (user_id, title, message, type) VALUES (?, 'Supplier Order', ?, 'Purchase')");
    $msg = "Reorder request created for " . $product['product_name'] . " (" . $suggested . " units).";
    mysqli_stmt_bind_param($notif, "is", $_SESSION['user_id'], $msg);
    mysqli_stmt_execute($notif);

    send_success("Reorder request sent successfully.", ["requested_quantity" => $suggested]);
} else {
    send_error("Failed to create reorder request.", 500);
}
