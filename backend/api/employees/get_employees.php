<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$res = mysqli_query($conn, "
    SELECT e.*, u.email AS login_email, u.role
    FROM employees e
    JOIN users u ON e.user_id = u.id
    ORDER BY e.created_at DESC
");
send_success("Employees fetched successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
