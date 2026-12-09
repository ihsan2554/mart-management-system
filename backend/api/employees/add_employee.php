<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_role('Admin');
$input = get_json_input();

$full_name = trim($input['full_name'] ?? '');
$email = trim($input['email'] ?? '');
$password = trim($input['password'] ?? '');
$phone = trim($input['phone'] ?? '');
$address = trim($input['address'] ?? '');
$salary = (float)($input['salary'] ?? 0);
$joining_date = $input['joining_date'] ?? date('Y-m-d');
$role = $input['role'] ?? 'Employee';

if (empty($full_name) || empty($email) || empty($password)) {
    send_error("Full name, email, and password are required.");
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) send_error("Invalid email format.");

$check = mysqli_prepare($conn, "SELECT id FROM users WHERE email = ?");
mysqli_stmt_bind_param($check, "s", $email);
mysqli_stmt_execute($check);
if (mysqli_stmt_get_result($check)->fetch_assoc()) send_error("A user with this email already exists.");

mysqli_begin_transaction($conn);
try {
    $hash = password_hash($password, PASSWORD_BCRYPT);
    $userStmt = mysqli_prepare($conn, "INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)");
    mysqli_stmt_bind_param($userStmt, "ssss", $full_name, $email, $hash, $role);
    mysqli_stmt_execute($userStmt);
    $userId = mysqli_insert_id($conn);

    $empCode = "EMP-" . str_pad($userId, 3, "0", STR_PAD_LEFT);
    $empStmt = mysqli_prepare($conn, "INSERT INTO employees (user_id, employee_code, full_name, phone, email, address, salary, joining_date) VALUES (?,?,?,?,?,?,?,?)");
    mysqli_stmt_bind_param($empStmt, "isssssds", $userId, $empCode, $full_name, $phone, $email, $address, $salary, $joining_date);
    mysqli_stmt_execute($empStmt);

    mysqli_commit($conn);
    send_success("Employee added successfully.", ["id" => mysqli_insert_id($conn)]);
} catch (Exception $e) {
    mysqli_rollback($conn);
    send_error("Failed to add employee.", 500);
}
