<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

function scalar($conn, $sql) {
    $res = mysqli_query($conn, $sql);
    $row = mysqli_fetch_row($res);
    return $row ? $row[0] : 0;
}

$data = [
    "total_products"     => (int)scalar($conn, "SELECT COUNT(*) FROM products"),
    "total_categories"   => (int)scalar($conn, "SELECT COUNT(*) FROM categories"),
    "total_employees"    => (int)scalar($conn, "SELECT COUNT(*) FROM employees WHERE status='Active'"),
    "total_customers"    => (int)scalar($conn, "SELECT COUNT(*) FROM customers"),
    "total_suppliers"    => (int)scalar($conn, "SELECT COUNT(*) FROM suppliers"),
    "stock_value"        => (float)scalar($conn, "SELECT COALESCE(SUM(cost_price*quantity),0) FROM products"),
    "low_stock_count"    => (int)scalar($conn, "SELECT COUNT(*) FROM products WHERE quantity <= minimum_stock AND quantity > 0"),
    "out_of_stock_count" => (int)scalar($conn, "SELECT COUNT(*) FROM products WHERE quantity = 0"),
    "expiring_count"     => (int)scalar($conn, "SELECT COUNT(*) FROM products WHERE expiry_date IS NOT NULL AND expiry_date <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)"),
    "today_sales"        => (float)scalar($conn, "SELECT COALESCE(SUM(grand_total),0) FROM sales WHERE DATE(sale_date) = CURDATE()"),
    "weekly_sales"       => (float)scalar($conn, "SELECT COALESCE(SUM(grand_total),0) FROM sales WHERE YEARWEEK(sale_date,1) = YEARWEEK(CURDATE(),1)"),
    "monthly_sales"      => (float)scalar($conn, "SELECT COALESCE(SUM(grand_total),0) FROM sales WHERE MONTH(sale_date)=MONTH(CURDATE()) AND YEAR(sale_date)=YEAR(CURDATE())"),
    "total_revenue"      => (float)scalar($conn, "SELECT COALESCE(SUM(grand_total),0) FROM sales"),
];

// Profit = sum((price - cost_price) * quantity) across all sale items
$profitRes = mysqli_query($conn, "
    SELECT COALESCE(SUM((si.price - p.cost_price) * si.quantity), 0) AS profit
    FROM sale_items si
    JOIN products p ON si.product_id = p.id
");
$data["total_profit"] = (float)mysqli_fetch_assoc($profitRes)['profit'];

send_success("Dashboard stats fetched successfully.", $data);
