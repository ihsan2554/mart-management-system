<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

$res = mysqli_query($conn, "
    SELECT s.id, s.invoice_number, s.grand_total, s.payment_method, s.sale_date,
           c.customer_name, e.full_name AS employee_name
    FROM sales s
    LEFT JOIN customers c ON s.customer_id = c.id
    LEFT JOIN employees e ON s.employee_id = e.id
    ORDER BY s.sale_date DESC
");

$sales = mysqli_fetch_all($res, MYSQLI_ASSOC);
send_success("Sales fetched successfully.", $sales);
