<?php
/**
 * One-off helper: run this in the browser (localhost/mart_api/utils/generate_hash.php)
 * to generate fresh bcrypt hashes if the sample login accounts ever stop working.
 */
echo "admin123 => " . password_hash("admin123", PASSWORD_BCRYPT) . "<br>";
echo "employee123 => " . password_hash("employee123", PASSWORD_BCRYPT) . "<br>";
