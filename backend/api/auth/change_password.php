<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_error("Invalid request method.", 405);
}

$input = get_json_input();
$current_password = trim($input['current_password'] ?? '');
$new_password = trim($input['new_password'] ?? '');
$confirm_password = trim($input['confirm_password'] ?? '');

if (empty($current_password) || empty($new_password) || empty($confirm_password)) {
    send_error("All fields are required.");
}
if ($new_password !== $confirm_password) {
    send_error("New password and confirmation do not match.");
}
if (strlen($new_password) < 6) {
    send_error("New password must be at least 6 characters.");
}

$stmt = mysqli_prepare($conn, "SELECT password FROM users WHERE id = ?");
mysqli_stmt_bind_param($stmt, "i", $_SESSION['user_id']);
mysqli_stmt_execute($stmt);
$user = mysqli_stmt_get_result($stmt)->fetch_assoc();

if (!$user || !password_verify($current_password, $user['password'])) {
    send_error("Current password is incorrect.", 401);
}

$newHash = password_hash($new_password, PASSWORD_BCRYPT);
$upd = mysqli_prepare($conn, "UPDATE users SET password = ? WHERE id = ?");
mysqli_stmt_bind_param($upd, "si", $newHash, $_SESSION['user_id']);

if (mysqli_stmt_execute($upd)) {
    send_success("Password changed successfully.");
} else {
    send_error("Failed to update password.", 500);
}
