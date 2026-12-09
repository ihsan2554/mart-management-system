<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$res = mysqli_query($conn, "
    SELECT c.id, c.customer_name, COUNT(s.id) AS purchase_count,
           COALESCE(SUM(s.grand_total),0) AS total_spent,
           MAX(s.sale_date) AS last_purchase
    FROM customers c
    LEFT JOIN sales s ON s.customer_id = c.id
    GROUP BY c.id
    ORDER BY total_spent DESC
    LIMIT 20
");
send_success("Customer report generated successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
