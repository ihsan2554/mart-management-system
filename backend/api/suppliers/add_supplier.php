<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$name = trim($input['supplier_name'] ?? '');
$company = trim($input['company_name'] ?? '');
$phone = trim($input['phone'] ?? '');
$email = trim($input['email'] ?? '');
$address = trim($input['address'] ?? '');
$city = trim($input['city'] ?? '');
$country = trim($input['country'] ?? '');
$notes = trim($input['notes'] ?? '');

if (empty($name)) send_error("Supplier name is required.");
if ($email && !filter_var($email, FILTER_VALIDATE_EMAIL)) send_error("Invalid email format.");

$check = mysqli_prepare($conn, "SELECT id FROM suppliers WHERE (email = ? AND email != '') OR (phone = ? AND phone != '')");
mysqli_stmt_bind_param($check, "ss", $email, $phone);
mysqli_stmt_execute($check);
if (mysqli_stmt_get_result($check)->fetch_assoc()) send_error("A supplier with this email or phone already exists.");

$stmt = mysqli_prepare($conn, "INSERT INTO suppliers (supplier_name, company_name, phone, email, address, city, country, notes) VALUES (?,?,?,?,?,?,?,?)");
mysqli_stmt_bind_param($stmt, "ssssssss", $name, $company, $phone, $email, $address, $city, $country, $notes);

if (mysqli_stmt_execute($stmt)) {
    send_success("Supplier added successfully.", ["id" => mysqli_insert_id($conn)]);
} else {
    send_error("Failed to add supplier.", 500);
}
