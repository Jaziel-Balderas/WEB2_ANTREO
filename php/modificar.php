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
    echo json_encode(['success' => false, 'message' => 'Error de conexión a la base de datos.']);
    exit();
}

$action = $_POST['action'] ?? '';
$usu_id = $_POST['usu_id'] ?? 0;
$mensaje_salida = '';
$success = false;

if ($usu_id == 0) {
    echo json_encode(['success' => false, 'message' => 'ID de usuario no especificado.']);
    exit();
}

if ($action == 'update_status') {
    $status = $_POST['status'] ?? 0; 
    
    $sql = "CALL sp_actualizar_status_usuario(?, ?)";
    $stmt = $conexion->prepare($sql);
    $stmt->bind_param("ii", $usu_id, $status);

    if ($stmt->execute()) {
        $success = true;
        $mensaje_salida = 'Estado de usuario actualizado a ' . ($status ? 'Activo' : 'Inactivo') . '.';
    } else {
        $mensaje_salida = 'Error al actualizar estado: ' . $stmt->error;
    }
    $stmt->close();

} elseif ($action == 'modify_user') {
    $p_nameuser = $_POST['usu_nameuser'] ?? '';
    $p_country = $_POST['usu_country'] ?? '';
    $p_mail = $_POST['usu_mail'] ?? '';
    $p_rol = $_POST['usu_rol'] ?? '';
    $p_nueva_pass = $_POST['usu_pass'] ?? NULL;
    $p_photo = NULL;
    
    
    $sql = "CALL sp_modificar_usuario(?, ?, ?, ?, ?, ?, ?, @p_mensaje)";
    $stmt = $conexion->prepare($sql);
    
    $stmt->bind_param("issssss", 
        $usu_id, 
        $p_nameuser, 
        $p_country, 
        $p_mail, 
        $p_rol, 
        $p_photo, 
        $p_nueva_pass 
    );

    if ($stmt->execute()) {
        $result = $conexion->query("SELECT @p_mensaje AS mensaje");
        $row = $result->fetch_assoc();
        $mensaje_salida = $row['mensaje'];

        $success = strpos($mensaje_salida, 'ERROR') === false;

    } else {
        $mensaje_salida = 'Error al ejecutar modificación: ' . $stmt->error;
    }
    $stmt->close();

} else {
    $mensaje_salida = 'Acción no válida.';
}

echo json_encode(['success' => $success, 'message' => $mensaje_salida]);
$conexion->close();
?>