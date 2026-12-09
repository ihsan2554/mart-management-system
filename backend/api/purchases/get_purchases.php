<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$res = mysqli_query($conn, "
    SELECT p.*, s.supplier_name, s.company_name, u.name AS created_by_name
    FROM purchases p
    LEFT JOIN suppliers s ON p.supplier_id = s.id
    LEFT JOIN users u ON p.created_by = u.id
    ORDER BY p.purchase_date DESC
");
send_success("Purchases fetched successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
