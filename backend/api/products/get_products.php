<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$category = isset($_GET['category_id']) ? (int)$_GET['category_id'] : 0;

$sql = "SELECT p.*, c.category_name, s.supplier_name
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN suppliers s ON p.supplier_id = s.id
        WHERE 1=1";
$types = "";
$params = [];

if ($search !== '') {
    $sql .= " AND (p.product_name LIKE ? OR p.sku LIKE ? OR p.barcode LIKE ? OR p.brand LIKE ?)";
    $like = "%$search%";
    $types .= "ssss";
    array_push($params, $like, $like, $like, $like);
}

if ($category > 0) {
    $sql .= " AND p.category_id = ?";
    $types .= "i";
    $params[] = $category;
}

$sql .= " ORDER BY p.created_at DESC";

$stmt = mysqli_prepare($conn, $sql);
if ($types !== "") {
    mysqli_stmt_bind_param($stmt, $types, ...$params);
}
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

$products = [];
while ($row = mysqli_fetch_assoc($result)) {
    $qty = (int)$row['quantity'];
    $min = (int)$row['minimum_stock'];
    $expiry = $row['expiry_date'];

    if ($qty === 0) {
        $status = "Out Of Stock";
    } elseif ($expiry && strtotime($expiry) < time()) {
        $status = "Expired";
    } elseif ($qty <= $min) {
        $status = "Low Stock";
    } else {
        $status = "Healthy";
    }
    $row['stock_status'] = $status;
    $products[] = $row;
}
mysqli_stmt_close($stmt);

send_success("Products fetched successfully.", $products);
