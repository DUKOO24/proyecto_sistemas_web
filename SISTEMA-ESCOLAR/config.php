<?php
$servername = "localhost";
$username = "root";
$password = "";
$database = "escuela";

// Crear conexión
$conn = new mysqli($servername, $username, $password, $database);

// Verificar conexión
if ($conn->connect_error) {
    http_response_code(500);
    die(json_encode([
        'success' => false,
        'message' => 'Conexión fallida: ' . $conn->connect_error
    ]));
}

// Configurar charset
$conn->set_charset("utf8");
?>
