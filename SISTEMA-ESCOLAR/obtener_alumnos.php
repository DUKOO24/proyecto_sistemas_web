<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Incluir configuración de base de datos
include 'config.php';

try {
    $sql = "SELECT id, nombre, grupo, DATE_FORMAT(fecha_registro, '%d/%m/%Y %H:%i') as fecha_registro 
            FROM alumnos 
            ORDER BY grupo, nombre";

    $result = $conn->query($sql);

    $alumnos = array();

    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $alumnos[] = $row;
        }
    }

    echo json_encode($alumnos);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false, 
        'message' => 'Error al obtener alumnos: ' . $e->getMessage()
    ]);
}

$conn->close();
?>