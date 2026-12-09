<?php
/**
 * Include this AFTER utils/response.php in any protected endpoint.
 * Usage:
 *   require_login();                 // any logged-in user
 *   require_role('Admin');           // admin only
 */
function require_login() {
    if (!isset($_SESSION['user_id'])) {
        send_error("Unauthorized. Please log in.", 401);
    }
}

function require_role($role) {
    require_login();
    if ($_SESSION['role'] !== $role) {
        send_error("Forbidden. You do not have permission to perform this action.", 403);
    }
}

function current_user_id() {
    return $_SESSION['user_id'] ?? null;
}

function current_role() {
    return $_SESSION['role'] ?? null;
}
