<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$id = (int)($_GET['id'] ?? 0);
if ($id <= 0) send_error("Purchase id is required.");

$stmt = mysqli_prepare($conn, "
    SELECT p.*, s.supplier_name, s.company_name, s.phone, s.email
    FROM purchases p
    LEFT JOIN suppliers s ON p.supplier_id = s.id
    WHERE p.id = ?");
mysqli_stmt_bind_param($stmt, "i", $id);
mysqli_stmt_execute($stmt);
$purchase = mysqli_stmt_get_result($stmt)->fetch_assoc();
if (!$purchase) send_error("Purchase not found.", 404);

$itemsStmt = mysqli_prepare($conn, "
    SELECT pi.*, pr.product_name, pr.sku
    FROM purchase_items pi
    JOIN products pr ON pi.product_id = pr.id
    WHERE pi.purchase_id = ?");
mysqli_stmt_bind_param($itemsStmt, "i", $id);
mysqli_stmt_execute($itemsStmt);
$purchase['items'] = mysqli_stmt_get_result($itemsStmt)->fetch_all(MYSQLI_ASSOC);

send_success("Purchase details fetched successfully.", $purchase);
