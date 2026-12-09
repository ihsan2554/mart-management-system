<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$res = mysqli_query($conn, "
    SELECT p.*, s.supplier_name,
        GREATEST((p.minimum_stock * 2) - p.quantity, p.minimum_stock) AS suggested_reorder_qty
    FROM products p
    LEFT JOIN suppliers s ON p.supplier_id = s.id
    WHERE p.quantity <= p.minimum_stock AND p.quantity > 0
    ORDER BY p.quantity ASC
");
send_success("Low stock products fetched successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
