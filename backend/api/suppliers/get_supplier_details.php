<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$id = (int)($_GET['id'] ?? 0);
if ($id <= 0) send_error("Supplier id is required.");

$stmt = mysqli_prepare($conn, "SELECT * FROM suppliers WHERE id = ?");
mysqli_stmt_bind_param($stmt, "i", $id);
mysqli_stmt_execute($stmt);
$supplier = mysqli_stmt_get_result($stmt)->fetch_assoc();
if (!$supplier) send_error("Supplier not found.", 404);

$prodStmt = mysqli_prepare($conn, "SELECT id, product_name, quantity, selling_price FROM products WHERE supplier_id = ?");
mysqli_stmt_bind_param($prodStmt, "i", $id);
mysqli_stmt_execute($prodStmt);
$supplier['products'] = mysqli_stmt_get_result($prodStmt)->fetch_all(MYSQLI_ASSOC);

$purStmt = mysqli_prepare($conn, "SELECT id, purchase_number, total_amount, order_status, purchase_date FROM purchases WHERE supplier_id = ? ORDER BY purchase_date DESC");
mysqli_stmt_bind_param($purStmt, "i", $id);
mysqli_stmt_execute($purStmt);
$supplier['purchases'] = mysqli_stmt_get_result($purStmt)->fetch_all(MYSQLI_ASSOC);

send_success("Supplier details fetched successfully.", $supplier);
