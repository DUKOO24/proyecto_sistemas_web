<?php
$servername = "localhost";
$username = "root";
$password = "";
$database = "escuela";

echo "<h2>Probando conexión a la base de datos:</h2>";

// Crear conexión
$conn = new mysqli($servername, $username, $password, $database);

// Verificar conexión
if ($conn->connect_error) {
    echo "❌ Error de conexión: " . $conn->connect_error . "<br>";
    echo "Detalles:<br>";
    echo "- Servidor: " . $servername . "<br>";
    echo "- Usuario: " . $username . "<br>";
    echo "- Base de datos: " . $database . "<br>";
} else {
    echo "✅ Conexión exitosa a MySQL<br>";
    
    // Probar si la base de datos existe
    $result = $conn->query("SHOW DATABASES LIKE 'escuela'");
    if ($result->num_rows > 0) {
        echo "✅ Base de datos 'escuela' encontrada<br>";
        
        // Probar si la tabla alumnos existe
        $conn->select_db('escuela');
        $result = $conn->query("SHOW TABLES LIKE 'alumnos'");
        if ($result->num_rows > 0) {
            echo "✅ Tabla 'alumnos' encontrada<br>";
            
            // Contar alumnos
            $result = $conn->query("SELECT COUNT(*) as total FROM alumnos");
            $row = $result->fetch_assoc();
            echo "✅ Alumnos en la tabla: " . $row['total'] . "<br>";
        } else {
            echo "❌ Tabla 'alumnos' NO encontrada<br>";
        }
    } else {
        echo "❌ Base de datos 'escuela' NO encontrada<br>";
    }
    
    $conn->close();
}
?>