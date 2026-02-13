<?php

$host = "localhost";
$usuario_db = "root";
$contrasena_db = "jaziel2002"; 
$nombre_db = "BDM"; 
$port = 3306; 

$conexion = new mysqli($host, $usuario_db, $contrasena_db, $nombre_db, $port);
$conexion->set_charset("utf8");

header('Content-Type: application/json');

if ($conexion->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error de conexión: ' . $conexion->connect_error]);
    exit();
}


$sql = "CALL sp_consultar_usuarios()";
$result = $conexion->query($sql);

if ($result) {
    $users = [];
    while ($row = $result->fetch_assoc()) {
        $users[] = $row;
    }
    
    echo json_encode(['success' => true, 'data' => $users]);
    
} else {

    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error al consultar usuarios: ' . $conexion->error]);
}

$conexion->close();
?>