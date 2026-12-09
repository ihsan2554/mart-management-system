<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

$q = trim($_GET['q'] ?? '');

$sql = "SELECT id, product_name, sku, barcode, image, selling_price, quantity
        FROM products
        WHERE status = 'Active' AND quantity > 0";
$types = "";
$params = [];

if ($q !== '') {
    $sql .= " AND (product_name LIKE ? OR sku LIKE ? OR barcode LIKE ?)";
    $like = "%$q%";
    $types = "sss";
    $params = [$like, $like, $like];
}
$sql .= " ORDER BY product_name ASC LIMIT 50";

$stmt = mysqli_prepare($conn, $sql);
if ($types !== "") {
    mysqli_stmt_bind_param($stmt, $types, ...$params);
}
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

$products = [];
while ($row = mysqli_fetch_assoc($result)) {
    $products[] = $row;
}

send_success("Products fetched.", $products);
