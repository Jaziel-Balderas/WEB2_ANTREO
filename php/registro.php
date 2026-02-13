<?php
function sendJsonResponse($data, $statusCode = 200) {
    header('Content-Type: application/json');
    http_response_code($statusCode);
    echo json_encode($data);
    exit();
}

$host = "localhost";
$usuario_db = "root";
$contrasena_db = "jaziel2002"; 
$nombre_db = "BDM"; 
$port = 3306; 
$success_redirect_url = '../html/sign-In.html'; 
$default_user_rol = 'Estandar';

$conexion = new mysqli($host, $usuario_db, $contrasena_db, $nombre_db, $port);
$conexion->set_charset("utf8");

if ($conexion->connect_error) {
    sendJsonResponse(['success' => false, 'message' => 'Fallo de conexión a la base de datos.'], 500);
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    sendJsonResponse(['success' => false, 'message' => 'Errer de solicitud'], 405);
}

$p_photo = NULL; 

$p_name = $_POST['fullname'] ?? '';      
$p_nameuser = $_POST['username'] ?? ''; 
$p_mail = $_POST['email'] ?? '';          
$p_pass_texto = $_POST['password'] ?? '';  
$p_gen = $_POST['gen'] ?? '';             
$p_birth = $_POST['birthdate'] ?? '';    
$p_country = $_POST['country'] ?? '';     
$p_nationality = $_POST['nationality'] ?? ''; 
$p_rol = $default_user_rol; 

$regex_password = '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?=.{8,})/';

if (!preg_match($regex_password, $p_pass_texto)) {
    $conexion->close();
    sendJsonResponse([
        'success' => false, 
        'message' => 'La contraseña no cumple los requisitos de seguridad.'
    ], 400);
}

$password_hash = password_hash($p_pass_texto, PASSWORD_DEFAULT);

$sql = "CALL sp_registrar_usuario(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, @p_mensaje)";

$stmt = $conexion->prepare($sql);

if (!$stmt) {
    $conexion->close();
    sendJsonResponse(['success' => false, 'message' => 'Error interno: Fallo en la preparación del SP.'], 500);
}

$stmt->bind_param("ssssssssss",
    $p_nameuser,    // usu_nameuser
    $p_name,        // usu_name
    $p_birth,       // usu_birth (DATE)
    $p_gen,         // usu_gen
    $p_country,     // usu_country
    $p_nationality, // usu_nationality
    $p_mail,        // usu_mail
    $password_hash, // usu_pass (HASH)
    $p_rol,         // usu_rol
    $p_photo        // usu_photo (NULL)
);

if (!$stmt->execute()) {
    $error_message = $stmt->error;
    $stmt->close();
    $conexion->close();
    sendJsonResponse(['success' => false, 'message' => 'Error al ejecutar el registro: ' . $error_message], 500);
}
$stmt->close();


$result = $conexion->query("SELECT @p_mensaje AS mensaje");
$row = $result->fetch_assoc();
$sp_mensaje = $row['mensaje'];

$conexion->close();

if (strpos($sp_mensaje, 'ERROR') === 0) {
    sendJsonResponse(['success' => false, 'message' => $sp_mensaje], 409);
} else {
    sendJsonResponse([
        'success' => true,
        'message' => $sp_mensaje,
        'redirect_url' => $success_redirect_url 
    ], 201);
}
?>