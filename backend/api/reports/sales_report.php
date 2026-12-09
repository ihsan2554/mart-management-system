<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$from = $_GET['from'] ?? date('Y-m-01');
$to = $_GET['to'] ?? date('Y-m-d');

$stmt = mysqli_prepare($conn, "
    SELECT s.*, c.customer_name, e.full_name AS employee_name
    FROM sales s
    LEFT JOIN customers c ON s.customer_id = c.id
    LEFT JOIN employees e ON s.employee_id = e.id
    WHERE DATE(s.sale_date) BETWEEN ? AND ?
    ORDER BY s.sale_date DESC");
mysqli_stmt_bind_param($stmt, "ss", $from, $to);
mysqli_stmt_execute($stmt);
$sales = mysqli_stmt_get_result($stmt)->fetch_all(MYSQLI_ASSOC);

$summaryStmt = mysqli_prepare($conn, "
    SELECT
        COUNT(*) AS invoice_count,
        COALESCE(SUM(grand_total),0) AS revenue,
        COALESCE(AVG(grand_total),0) AS avg_invoice
    FROM sales WHERE DATE(sale_date) BETWEEN ? AND ?");
mysqli_stmt_bind_param($summaryStmt, "ss", $from, $to);
mysqli_stmt_execute($summaryStmt);
$summary = mysqli_stmt_get_result($summaryStmt)->fetch_assoc();

$profitStmt = mysqli_prepare($conn, "
    SELECT COALESCE(SUM((si.price - p.cost_price) * si.quantity), 0) AS profit
    FROM sale_items si
    JOIN products p ON si.product_id = p.id
    JOIN sales s ON si.sale_id = s.id
    WHERE DATE(s.sale_date) BETWEEN ? AND ?");
mysqli_stmt_bind_param($profitStmt, "ss", $from, $to);
mysqli_stmt_execute($profitStmt);
$summary['profit'] = mysqli_stmt_get_result($profitStmt)->fetch_assoc()['profit'];

send_success("Sales report generated successfully.", ["summary" => $summary, "sales" => $sales]);
