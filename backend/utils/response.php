<?php
/**
 * Shared bootstrap for every API file.
 * Sets CORS + JSON headers and provides helper response functions.
 */
$allowed_origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins)) {
    header("Access-Control-Allow-Origin: $origin");
}
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Never leak raw PHP errors to the client
error_reporting(E_ALL);
ini_set('display_errors', '0');

session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'samesite' => 'Lax'
]);
session_start();

function send_success($message, $data = []) {
    echo json_encode(["status" => true, "message" => $message, "data" => $data]);
    exit();
}

function send_error($message, $code = 400) {
    http_response_code($code);
    echo json_encode(["status" => false, "message" => $message]);
    exit();
}

function get_json_input() {
    $input = json_decode(file_get_contents("php://input"), true);
    return is_array($input) ? $input : [];
}
