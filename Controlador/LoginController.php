<?php
session_start();

require_once '../Modelo/UserModel.php';

class LoginController
{
    private $userModel;

    public function __construct()
    {
        // Instanciamos el modelo para no escribir SQL aquí
        $this->userModel = new UserModel();
    }

    public function handleLogin()
    {
        // Forzar que la respuesta siempre sea JSON
        header('Content-Type: application/json');

        // Validar método POST
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            $this->sendJSON(['success' => false, 'message' => 'Método no permitido'], 405);
        }

        //Limpiar y recibir inputs
        $user_input = trim($_POST['user_input'] ?? '');
        $password = $_POST['password'] ?? '';

        if (empty($user_input) || empty($password)) {
            $this->sendJSON(['success' => false, 'message' => 'Por favor, completa todos los campos'], 400);
        }

        //ORM: Pedimos los datos al modelo
        $user = $this->userModel->findByCredentials($user_input);

        //Verificación de seguridad
        if ($user && password_verify($password, $user['usu_pass'])) {

            // Crear la sesión
            $_SESSION['user_id'] = $user['usu_id'];
            $_SESSION['user_name'] = $user['usu_nameuser'];
            $_SESSION['user_role'] = $user['usu_rol'];

            // Respuesta JSON exitosa
            $this->sendJSON([
                'success' => true,
                'message' => '¡Bienvenido a LA CASACA!',
                'redirect_url' => '../Vista/index.html' 
            ]);

        } else {
            // Error de credenciales
            $this->sendJSON(['success' => false, 'message' => 'Usuario o contraseña incorrectos'], 401);
        }
    }

    private function sendJSON($data, $code = 200)
    {
        http_response_code($code);
        echo json_encode($data);
        exit;
    }
}

$controller = new LoginController();
$controller->handleLogin();