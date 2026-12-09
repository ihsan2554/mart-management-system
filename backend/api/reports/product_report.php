<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

$best = mysqli_query($conn, "
    SELECT p.id, p.product_name, SUM(si.quantity) AS units_sold, SUM(si.total) AS revenue,
           SUM((si.price - p.cost_price) * si.quantity) AS profit
    FROM sale_items si
    JOIN products p ON si.product_id = p.id
    GROUP BY p.id
    ORDER BY units_sold DESC
    LIMIT 15
");

$slow = mysqli_query($conn, "
    SELECT p.id, p.product_name, p.quantity, p.created_at,
           COALESCE(SUM(si.quantity), 0) AS units_sold
    FROM products p
    LEFT JOIN sale_items si ON si.product_id = p.id
    GROUP BY p.id
    HAVING units_sold <= 2
    ORDER BY units_sold ASC, p.quantity DESC
    LIMIT 15
");

send_success("Product report generated successfully.", [
    "best_selling" => mysqli_fetch_all($best, MYSQLI_ASSOC),
    "slow_moving" => mysqli_fetch_all($slow, MYSQLI_ASSOC),
]);
