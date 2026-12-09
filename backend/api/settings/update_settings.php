<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_role('Admin');
$input = get_json_input();

$store_name = trim($input['store_name'] ?? 'My Mart');
$address = trim($input['address'] ?? '');
$phone = trim($input['phone'] ?? '');
$email = trim($input['email'] ?? '');
$currency = trim($input['currency'] ?? 'PKR');
$tax_rate = (float)($input['tax_rate'] ?? 0);
$invoice_prefix = trim($input['invoice_prefix'] ?? 'INV-');
$theme = $input['theme'] ?? 'Light';

$existing = mysqli_fetch_assoc(mysqli_query($conn, "SELECT id FROM settings LIMIT 1"));

if ($existing) {
    $stmt = mysqli_prepare($conn, "UPDATE settings SET store_name=?, address=?, phone=?, email=?, currency=?, tax_rate=?, invoice_prefix=?, theme=? WHERE id=?");
    mysqli_stmt_bind_param($stmt, "sssssdssi", $store_name, $address, $phone, $email, $currency, $tax_rate, $invoice_prefix, $theme, $existing['id']);
} else {
    $stmt = mysqli_prepare($conn, "INSERT INTO settings (store_name, address, phone, email, currency, tax_rate, invoice_prefix, theme) VALUES (?,?,?,?,?,?,?,?)");
    mysqli_stmt_bind_param($stmt, "sssssdss", $store_name, $address, $phone, $email, $currency, $tax_rate, $invoice_prefix, $theme);
}

if (mysqli_stmt_execute($stmt)) {
    send_success("Settings updated successfully.");
} else {
    send_error("Failed to update settings.", 500);
}
