<?php
header("Content-Type: application/json");
require "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$stmt = $pdo->prepare(
    "SELECT * FROM users WHERE username=? AND password=MD5(?)"
);
$stmt->execute([$data['username'], $data['password']]);

echo json_encode([
    "success" => $stmt->rowCount() === 1
]);
