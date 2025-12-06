<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

// Incluir configuración de base de datos
include 'config.php';

// Verificar método
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Obtener datos del formulario
    $nombre = trim($_POST['nombre'] ?? '');
    $grupo = trim($_POST['grupo'] ?? '');
    
    // Validar datos
    if (empty($nombre) || empty($grupo)) {
        http_response_code(400);
        echo json_encode([
            'success' => false, 
            'message' => 'Todos los campos son obligatorios'
        ]);
        exit;
    }
    
    try {
        // Preparar y ejecutar consulta
        $stmt = $conn->prepare("INSERT INTO alumnos (nombre, grupo) VALUES (?, ?)");
        $stmt->bind_param("ss", $nombre, $grupo);
        
        if ($stmt->execute()) {
            echo json_encode([
                'success' => true, 
                'message' => 'Alumno registrado correctamente'
            ]);
        } else {
            throw new Exception('Error en la ejecución: ' . $stmt->error);
        }
        
        $stmt->close();
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false, 
            'message' => 'Error al registrar alumno: ' . $e->getMessage()
        ]);
    }
    
    $conn->close();
} else {
    http_response_code(405);
    echo json_encode([
        'success' => false, 
        'message' => 'Método no permitido. Use POST.'
    ]);
}
?>