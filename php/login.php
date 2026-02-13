<?php

$host = "localhost";
$usuario_db = "root";
$contrasena_db = "jaziel2002";
$nombre_db = "bdm";
$port = 3306; 

$success_redirect_url = '../html/index.html'; 

function sendJsonResponse($data, $statusCode = 200) {
    header('Content-Type: application/json');
    http_response_code($statusCode);
    echo json_encode($data);
    exit(); 
}

$conexion = new mysqli($host, $usuario_db, $contrasena_db, $nombre_db, $port);
$conexion->set_charset("utf8");

if ($conexion->connect_error) {
    sendJsonResponse([
        'success' => false, 
        'message' => 'Fallo de conexión con la base de datos.'
    ], 500);
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    sendJsonResponse([
        'success' => false, 
        'message' => 'ERROR'
    ], 405);
}

$user_input = $_POST['user_input'] ?? '';
$password_texto = $_POST['password'] ?? '';

if (empty($user_input) || empty($password_texto)) {
    sendJsonResponse([
        'success' => false, 
        'message' => 'Ingrese su nombre de usuario o correo electrónico y contraseña.'
    ], 400); 
}

$sql = "SELECT usu_id, usu_nameuser FROM users 
        WHERE (usu_nameuser = ? OR usu_mail = ?) 
          AND usu_pass = ?";

$stmt = $conexion->prepare($sql);

if (!$stmt) {
    $conexion->close();
    sendJsonResponse([
        'success' => false, 
        'message' => 'Fallo en la preparación de la consulta.'
    ], 500);
}

$stmt->bind_param("sss", $user_input, $user_input, $password_texto);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    
    $user = $result->fetch_assoc();
    
    $stmt->close();
    $conexion->close();

    sendJsonResponse([
        'success' => true,
        'message' => 'Inicio de sesión exitoso.',
        'user_id' => $user['usu_id'], 
        'redirect_url' => $success_redirect_url 
    ], 200);

} else {
    $stmt->close();
    $conexion->close();
    sendJsonResponse([
        'success' => false, 
        'message' => 'No se pudo iniciar sesión.' 
    ], 401);
}

$conexion->close();
?>