<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_role('Admin');
$input = get_json_input();
$id = (int)($input['id'] ?? 0);
$full_name = trim($input['full_name'] ?? '');
$phone = trim($input['phone'] ?? '');
$address = trim($input['address'] ?? '');
$salary = (float)($input['salary'] ?? 0);
$status = $input['status'] ?? 'Active';

if ($id <= 0 || empty($full_name)) send_error("Employee id and name are required.");

$stmt = mysqli_prepare($conn, "UPDATE employees SET full_name=?, phone=?, address=?, salary=?, status=? WHERE id=?");
mysqli_stmt_bind_param($stmt, "sssdsi", $full_name, $phone, $address, $salary, $status, $id);

if (mysqli_stmt_execute($stmt)) {
    send_success("Employee updated successfully.");
} else {
    send_error("Failed to update employee.", 500);
}
