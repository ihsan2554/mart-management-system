<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$id = (int)($input['id'] ?? 0);
$name = trim($input['category_name'] ?? '');
$desc = trim($input['description'] ?? '');
$status = $input['status'] ?? 'Active';

if ($id <= 0 || empty($name)) send_error("Category id and name are required.");

$stmt = mysqli_prepare($conn, "UPDATE categories SET category_name=?, description=?, status=? WHERE id=?");
mysqli_stmt_bind_param($stmt, "sssi", $name, $desc, $status, $id);

if (mysqli_stmt_execute($stmt)) {
    send_success("Category updated successfully.");
} else {
    send_error("Failed to update category.", 500);
}
