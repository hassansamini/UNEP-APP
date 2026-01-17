<?php
header("Content-Type: application/json");
require "db.php";

$method = $_SERVER['REQUEST_METHOD'];

if ($method === "GET") {
    echo json_encode(
        $pdo->query("SELECT * FROM staff")->fetchAll()
    );
}

if ($method === "POST") {
    $d = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("
        INSERT INTO staff
        (indexnumber, fullnames, email, currentlocation, education,
         dutystation, remote_available, software, software_level,
         language, responsibility_level)
        VALUES (?,?,?,?,?,?,?,?,?,?,?)
    ");
    $stmt->execute(array_values($d));
    echo json_encode(["status" => "added"]);
}

if ($method === "DELETE") {
    $d = json_decode(file_get_contents("php://input"), true);
    $pdo->prepare("DELETE FROM staff WHERE id=?")->execute([$d['id']]);
    echo json_encode(["status" => "deleted"]);
}
