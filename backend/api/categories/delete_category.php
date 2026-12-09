<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../middleware/auth.php';

require_login();
$input = get_json_input();
$id = (int)($input['id'] ?? 0);
if ($id <= 0) send_error("Category id is required.");

$check = mysqli_prepare($conn, "SELECT COUNT(*) AS cnt FROM products WHERE category_id = ?");
mysqli_stmt_bind_param($check, "i", $id);
mysqli_stmt_execute($check);
$cnt = mysqli_stmt_get_result($check)->fetch_assoc()['cnt'];

if ($cnt > 0) {
    send_error("Cannot delete category because products exist.");
}

$stmt = mysqli_prepare($conn, "DELETE FROM categories WHERE id = ?");
mysqli_stmt_bind_param($stmt, "i", $id);

if (mysqli_stmt_execute($stmt)) {
    send_success("Category deleted successfully.");
} else {
    send_error("Failed to delete category.", 500);
}
