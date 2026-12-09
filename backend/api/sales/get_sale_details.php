<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

$saleId = (int)($_GET['id'] ?? 0);
if ($saleId <= 0) {
    send_error("Sale id is required.");
}

$saleStmt = mysqli_prepare($conn, "
    SELECT s.*, c.customer_name, e.full_name AS employee_name
    FROM sales s
    LEFT JOIN customers c ON s.customer_id = c.id
    LEFT JOIN employees e ON s.employee_id = e.id
    WHERE s.id = ?");
mysqli_stmt_bind_param($saleStmt, "i", $saleId);
mysqli_stmt_execute($saleStmt);
$sale = mysqli_stmt_get_result($saleStmt)->fetch_assoc();

if (!$sale) {
    send_error("Sale not found.", 404);
}

$itemsStmt = mysqli_prepare($conn, "
    SELECT si.*, p.product_name, p.sku, p.cost_price
    FROM sale_items si
    JOIN products p ON si.product_id = p.id
    WHERE si.sale_id = ?");
mysqli_stmt_bind_param($itemsStmt, "i", $saleId);
mysqli_stmt_execute($itemsStmt);
$items = mysqli_stmt_get_result($itemsStmt)->fetch_all(MYSQLI_ASSOC);

$profit = 0;
foreach ($items as $it) {
    $profit += ($it['price'] - $it['cost_price']) * $it['quantity'];
}

$sale['items'] = $items;
$sale['profit'] = $profit;

send_success("Sale details fetched successfully.", $sale);
