<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

// Sales for last 7 days
$sales7 = [];
$res = mysqli_query($conn, "
    SELECT DATE(sale_date) AS day, COALESCE(SUM(grand_total),0) AS total
    FROM sales
    WHERE sale_date >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
    GROUP BY DATE(sale_date)
    ORDER BY day ASC
");
while ($row = mysqli_fetch_assoc($res)) {
    $sales7[] = $row;
}

// Category distribution
$categoryDist = [];
$res = mysqli_query($conn, "
    SELECT c.category_name, COUNT(p.id) AS product_count
    FROM categories c
    LEFT JOIN products p ON p.category_id = c.id
    GROUP BY c.id
");
while ($row = mysqli_fetch_assoc($res)) {
    $categoryDist[] = $row;
}

// Top selling products (by quantity sold)
$topProducts = [];
$res = mysqli_query($conn, "
    SELECT p.product_name, SUM(si.quantity) AS total_sold
    FROM sale_items si
    JOIN products p ON si.product_id = p.id
    GROUP BY si.product_id
    ORDER BY total_sold DESC
    LIMIT 10
");
while ($row = mysqli_fetch_assoc($res)) {
    $topProducts[] = $row;
}

// Inventory status breakdown
$inventoryStatus = [
    "healthy"     => (int)mysqli_fetch_row(mysqli_query($conn, "SELECT COUNT(*) FROM products WHERE quantity > minimum_stock"))[0],
    "low_stock"   => (int)mysqli_fetch_row(mysqli_query($conn, "SELECT COUNT(*) FROM products WHERE quantity <= minimum_stock AND quantity > 0"))[0],
    "out_of_stock"=> (int)mysqli_fetch_row(mysqli_query($conn, "SELECT COUNT(*) FROM products WHERE quantity = 0"))[0],
    "expired"     => (int)mysqli_fetch_row(mysqli_query($conn, "SELECT COUNT(*) FROM products WHERE expiry_date IS NOT NULL AND expiry_date < CURDATE()"))[0],
];

send_success("Charts data fetched successfully.", [
    "sales_last_7_days" => $sales7,
    "category_distribution" => $categoryDist,
    "top_products" => $topProducts,
    "inventory_status" => $inventoryStatus
]);
