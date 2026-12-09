<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$res = mysqli_query($conn, "
    SELECT p.*, (p.cost_price * p.quantity) AS estimated_loss,
        CASE
            WHEN p.expiry_date < CURDATE() THEN 'Expired'
            WHEN p.expiry_date <= DATE_ADD(CURDATE(), INTERVAL 3 DAY) THEN 'Expiring in 3 days'
            WHEN p.expiry_date <= DATE_ADD(CURDATE(), INTERVAL 7 DAY) THEN 'Expiring in 7 days'
            WHEN p.expiry_date <= DATE_ADD(CURDATE(), INTERVAL 15 DAY) THEN 'Expiring in 15 days'
            WHEN p.expiry_date <= DATE_ADD(CURDATE(), INTERVAL 30 DAY) THEN 'Expiring in 30 days'
            ELSE 'Safe'
        END AS expiry_status
    FROM products p
    WHERE p.expiry_date IS NOT NULL
      AND p.expiry_date <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)
    ORDER BY p.expiry_date ASC
");
send_success("Expiry center data fetched successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
