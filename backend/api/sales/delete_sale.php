<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_role('Admin');

$input = get_json_input();
$id = (int)($input['id'] ?? 0);
if ($id <= 0) send_error("Sale id is required.");

$stmt = mysqli_prepare($conn, "DELETE FROM sales WHERE id = ?");
mysqli_stmt_bind_param($stmt, "i", $id);

if (mysqli_stmt_execute($stmt)) {
    send_success("Sale deleted successfully.");
} else {
    send_error("Failed to delete sale.", 500);
}
