<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$res = mysqli_query($conn, "SELECT * FROM suppliers ORDER BY created_at DESC");
send_success("Suppliers fetched successfully.", mysqli_fetch_all($res, MYSQLI_ASSOC));
