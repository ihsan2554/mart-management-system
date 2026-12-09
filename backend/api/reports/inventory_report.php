<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

$res = mysqli_query($conn, "
    SELECT p.id, p.product_name, p.sku, c.category_name, p.quantity, p.minimum_stock,
           p.cost_price, (p.cost_price * p.quantity) AS stock_value,
           CASE
             WHEN p.quantity = 0 THEN 'Out Of Stock'
             WHEN p.expiry_date IS NOT NULL AND p.expiry_date < CURDATE() THEN 'Expired'
             WHEN p.quantity <= p.minimum_stock THEN 'Low Stock'
             ELSE 'Healthy'
           END AS status
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    ORDER BY p.product_name ASC
");

$totalValue = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COALESCE(SUM(cost_price*quantity),0) AS v FROM products"))['v'];

send_success("Inventory report generated successfully.", [
    "products" => mysqli_fetch_all($res, MYSQLI_ASSOC),
    "total_stock_value" => (float)$totalValue
]);
