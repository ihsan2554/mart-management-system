<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$id = (int)($input['id'] ?? 0);
$name = trim($input['customer_name'] ?? '');
$phone = trim($input['phone'] ?? '');
$email = trim($input['email'] ?? '');
$address = trim($input['address'] ?? '');
$city = trim($input['city'] ?? '');
$notes = trim($input['notes'] ?? '');

if ($id <= 0 || empty($name)) send_error("Customer id and name are required.");

$stmt = mysqli_prepare($conn, "UPDATE customers SET customer_name=?, phone=?, email=?, address=?, city=?, notes=? WHERE id=?");
mysqli_stmt_bind_param($stmt, "ssssssi", $name, $phone, $email, $address, $city, $notes, $id);

if (mysqli_stmt_execute($stmt)) {
    send_success("Customer updated successfully.");
} else {
    send_error("Failed to update customer.", 500);
}
