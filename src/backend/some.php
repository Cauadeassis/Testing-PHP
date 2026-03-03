<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);

    $numero1 = floatval($data["firstValue"]);
    $numero2 = floatval($data["secondValue"]);
$operation = $data["operation"];

$result = match($operation) {
    "addition"       => $numero1 + $numero2,
    "subtraction"    => $numero1 - $numero2,
    "multiplication" => $numero1 * $numero2,
    "division"       => $numero2 != 0 ? $numero1 / $numero2 : null,
    default          => null
};
function somar($a, $b) {
    return $a + $b;
}
function saudacao($nome = "visitante") {
    return "Olá, $nome!";
}
echo json_encode(["result" => $result]);
}