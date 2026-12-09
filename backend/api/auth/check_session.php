<?php
require_once __DIR__ . '/../../utils/response.php';
require_once __DIR__ . '/../../middleware/auth.php';

if (!isset($_SESSION['user_id'])) {
    send_error("Not authenticated.", 401);
}

send_success("Session active.", [
    "id" => $_SESSION['user_id'],
    "name" => $_SESSION['name'],
    "role" => $_SESSION['role']
]);
