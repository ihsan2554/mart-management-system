<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$res = mysqli_query($conn, "
    SELECT s.id, s.supplier_name, s.company_name,
           COUNT(p.id) AS total_orders,
           COALESCE(SUM(CASE WHEN p.order_status = 'Pending' THEN 1 ELSE 0 END),0) AS pending_orders,
           COALESCE(SUM(p.total_amount),0) AS total_purchase_amount
    FROM suppliers s
    LEFT JOIN purchases p ON p.supplier_id = s.id
    GROUP BY s.id
    ORDER BY total_purchase_amount DESC
");
send_success("Supplier report generated successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
