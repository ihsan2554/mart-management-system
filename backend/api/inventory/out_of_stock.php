<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$res = mysqli_query($conn, "
    SELECT p.*, s.supplier_name
    FROM products p
    LEFT JOIN suppliers s ON p.supplier_id = s.id
    WHERE p.quantity = 0
    ORDER BY p.updated_at DESC
");
send_success("Out of stock products fetched successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
