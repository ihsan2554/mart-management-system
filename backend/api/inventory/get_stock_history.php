<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$product_id = (int)($_GET['product_id'] ?? 0);

$sql = "SELECT ih.*, p.product_name, u.name AS performed_by_name
        FROM inventory_history ih
        JOIN products p ON ih.product_id = p.id
        LEFT JOIN users u ON ih.performed_by = u.id";
if ($product_id > 0) {
    $sql .= " WHERE ih.product_id = " . $product_id;
}
$sql .= " ORDER BY ih.created_at DESC LIMIT 200";

$res = mysqli_query($conn, $sql);
send_success("Stock history fetched successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
