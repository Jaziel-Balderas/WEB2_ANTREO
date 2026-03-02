<?php
session_start();

require_once '../Modelo/UserModel.php';

class LoginController
{
    private $userModel;

    public function __construct()
    {
        $this->userModel = new UserModel();
    }

    public function handleLogin()
    {
        header('Content-Type: application/json');

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            $this->sendJSON(['success' => false, 'message' => 'Método no permitido'], 405);
        }

        $user_input = trim($_POST['user_input'] ?? '');
        $password = $_POST['password'] ?? '';

        if (empty($user_input) || empty($password)) {
            $this->sendJSON(['success' => false, 'message' => 'Por favor, completa todos los campos'], 400);
        }

        $user = $this->userModel->findByCredentials($user_input);

        if ($user && password_verify($password, $user['usu_pass'])) {

            $_SESSION['user_id'] = $user['usu_id'];
            $_SESSION['user_name'] = $user['usu_nameuser'];

            $this->sendJSON([
                'success' => true,
                'message' => '¡Bienvenido a LA CASACA!',
                'redirect_url' => '../Vista/index.html' 
            ]);

        } else {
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