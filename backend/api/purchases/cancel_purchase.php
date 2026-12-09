<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$id = (int)($input['id'] ?? 0);
if ($id <= 0) send_error("Purchase id is required.");

$stmt = mysqli_prepare($conn, "UPDATE purchases SET order_status = 'Cancelled' WHERE id = ? AND order_status = 'Pending'");
mysqli_stmt_bind_param($stmt, "i", $id);
mysqli_stmt_execute($stmt);

if (mysqli_stmt_affected_rows($stmt) > 0) {
    send_success("Purchase cancelled successfully.");
} else {
    send_error("Only pending purchases can be cancelled.");
}
