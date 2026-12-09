<?php
require_once __DIR__ . '/../../utils/response.php';

$_SESSION = [];
session_destroy();

send_success("Logged out successfully.");
