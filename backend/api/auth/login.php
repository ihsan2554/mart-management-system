<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_error("Invalid request method.", 405);
}

$input = get_json_input();
$email = trim($input['email'] ?? '');
$password = trim($input['password'] ?? '');

if (empty($email) || empty($password)) {
    send_error("Email and password are required.");
}

$stmt = mysqli_prepare($conn, "SELECT id, name, email, password, role, status FROM users WHERE email = ? LIMIT 1");
mysqli_stmt_bind_param($stmt, "s", $email);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);
$user = mysqli_fetch_assoc($result);
mysqli_stmt_close($stmt);

if (!$user) {
    send_error("Invalid email or password.", 401);
}

if ($user['status'] !== 'Active') {
    send_error("Your account has been deactivated. Contact admin.", 403);
}

if (!password_verify($password, $user['password'])) {
    send_error("Invalid email or password.", 401);
}

// Set session
$_SESSION['user_id'] = $user['id'];
$_SESSION['role'] = $user['role'];
$_SESSION['name'] = $user['name'];

// Update last login
$upd = mysqli_prepare($conn, "UPDATE users SET last_login = NOW() WHERE id = ?");
mysqli_stmt_bind_param($upd, "i", $user['id']);
mysqli_stmt_execute($upd);
mysqli_stmt_close($upd);

send_success("Login successful.", [
    "id" => $user['id'],
    "name" => $user['name'],
    "email" => $user['email'],
    "role" => $user['role']
]);
