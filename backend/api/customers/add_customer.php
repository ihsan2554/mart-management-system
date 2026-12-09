<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$name = trim($input['customer_name'] ?? '');
$phone = trim($input['phone'] ?? '');
$email = trim($input['email'] ?? '');
$address = trim($input['address'] ?? '');
$city = trim($input['city'] ?? '');
$notes = trim($input['notes'] ?? '');

if (empty($name)) send_error("Customer name is required.");

$stmt = mysqli_prepare($conn, "INSERT INTO customers (customer_name, phone, email, address, city, notes) VALUES (?,?,?,?,?,?)");
mysqli_stmt_bind_param($stmt, "ssssss", $name, $phone, $email, $address, $city, $notes);

if (mysqli_stmt_execute($stmt)) {
    send_success("Customer added successfully.", ["id" => mysqli_insert_id($conn)]);
} else {
    send_error("Failed to add customer.", 500);
}
