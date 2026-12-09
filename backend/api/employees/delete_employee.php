<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_role('Admin');
$input = get_json_input();
$id = (int)($input['id'] ?? 0);
if ($id <= 0) send_error("Employee id is required.");

$empStmt = mysqli_prepare($conn, "SELECT user_id FROM employees WHERE id = ?");
mysqli_stmt_bind_param($empStmt, "i", $id);
mysqli_stmt_execute($empStmt);
$emp = mysqli_stmt_get_result($empStmt)->fetch_assoc();
if (!$emp) send_error("Employee not found.", 404);

$stmt = mysqli_prepare($conn, "DELETE FROM users WHERE id = ?");
mysqli_stmt_bind_param($stmt, "i", $emp['user_id']);

if (mysqli_stmt_execute($stmt)) {
    send_success("Employee deleted successfully.");
} else {
    send_error("Failed to delete employee.", 500);
}
