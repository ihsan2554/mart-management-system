<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$name = trim($input['category_name'] ?? '');
$desc = trim($input['description'] ?? '');

if (empty($name)) send_error("Category name is required.");

$stmt = mysqli_prepare($conn, "INSERT INTO categories (category_name, description) VALUES (?, ?)");
mysqli_stmt_bind_param($stmt, "ss", $name, $desc);

if (mysqli_stmt_execute($stmt)) {
    send_success("Category added successfully.", ["id" => mysqli_insert_id($conn)]);
} else {
    send_error("Failed to add category.", 500);
}
