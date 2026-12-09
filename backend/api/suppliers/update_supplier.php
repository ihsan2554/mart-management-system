<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$id = (int)($input['id'] ?? 0);
$name = trim($input['supplier_name'] ?? '');
$company = trim($input['company_name'] ?? '');
$phone = trim($input['phone'] ?? '');
$email = trim($input['email'] ?? '');
$address = trim($input['address'] ?? '');
$city = trim($input['city'] ?? '');
$country = trim($input['country'] ?? '');
$notes = trim($input['notes'] ?? '');
$status = $input['status'] ?? 'Active';

if ($id <= 0 || empty($name)) send_error("Supplier id and name are required.");

$stmt = mysqli_prepare($conn, "UPDATE suppliers SET supplier_name=?, company_name=?, phone=?, email=?, address=?, city=?, country=?, notes=?, status=? WHERE id=?");
mysqli_stmt_bind_param($stmt, "sssssssssi", $name, $company, $phone, $email, $address, $city, $country, $notes, $status, $id);

if (mysqli_stmt_execute($stmt)) {
    send_success("Supplier updated successfully.");
} else {
    send_error("Failed to update supplier.", 500);
}
