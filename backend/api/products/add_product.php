<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_error("Invalid request method.", 405);
}

// Uses multipart/form-data because of image upload
$product_name = trim($_POST['product_name'] ?? '');
$sku = trim($_POST['sku'] ?? '');
$barcode = trim($_POST['barcode'] ?? '');
$category_id = !empty($_POST['category_id']) ? (int)$_POST['category_id'] : null;
$supplier_id = !empty($_POST['supplier_id']) ? (int)$_POST['supplier_id'] : null;
$brand = trim($_POST['brand'] ?? '');
$cost_price = (float)($_POST['cost_price'] ?? 0);
$selling_price = (float)($_POST['selling_price'] ?? 0);
$quantity = (int)($_POST['quantity'] ?? 0);
$minimum_stock = (int)($_POST['minimum_stock'] ?? 5);
$unit = trim($_POST['unit'] ?? 'pcs');
$manufacturing_date = $_POST['manufacturing_date'] ?? null;
$expiry_date = $_POST['expiry_date'] ?? null;
$description = trim($_POST['description'] ?? '');

if (empty($product_name) || empty($sku) || empty($barcode)) {
    send_error("Product name, SKU, and barcode are required.");
}
if ($cost_price < 0 || $selling_price < 0 || $quantity < 0) {
    send_error("Prices and quantity cannot be negative.");
}

// Uniqueness check
$check = mysqli_prepare($conn, "SELECT id FROM products WHERE sku = ? OR barcode = ?");
mysqli_stmt_bind_param($check, "ss", $sku, $barcode);
mysqli_stmt_execute($check);
if (mysqli_stmt_get_result($check)->fetch_assoc()) {
    send_error("A product with this SKU or barcode already exists.");
}
mysqli_stmt_close($check);

// Handle image upload
$image_path = null;
if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $allowed = ['jpg', 'jpeg', 'png', 'webp'];
    $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, $allowed)) {
        send_error("Invalid image format. Allowed: jpg, jpeg, png, webp.");
    }
    if ($_FILES['image']['size'] > 3 * 1024 * 1024) {
        send_error("Image size must be under 3MB.");
    }
    $filename = uniqid('prod_') . '.' . $ext;
    $target = __DIR__ . '/../../uploads/products/' . $filename;
    if (move_uploaded_file($_FILES['image']['tmp_name'], $target)) {
        $image_path = 'uploads/products/' . $filename;
    }
}

$stmt = mysqli_prepare($conn, "INSERT INTO products
    (category_id, supplier_id, product_name, sku, barcode, brand, image, cost_price, selling_price, quantity, minimum_stock, unit, manufacturing_date, expiry_date, description)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");

mysqli_stmt_bind_param(
    $stmt, "iisssssddiissss",
    $category_id, $supplier_id, $product_name, $sku, $barcode, $brand, $image_path,
    $cost_price, $selling_price, $quantity, $minimum_stock, $unit, $manufacturing_date, $expiry_date, $description
);

if (mysqli_stmt_execute($stmt)) {
    $newId = mysqli_insert_id($conn);
    send_success("Product added successfully.", ["id" => $newId]);
} else {
    send_error("Failed to add product.", 500);
}
