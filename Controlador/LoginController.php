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

        $raw = file_get_contents("php://input");
        $data = json_decode($raw, true);

        if (!$data) {
            echo json_encode(['success' => false, 'message' => 'ERROR, no hay datos']);
            return;
        }

        $user_input = trim($data['user_input'] ?? '');
        $password = $data['password'] ?? '';

        if (empty($user_input) || empty($password)) {
            echo json_encode(['success' => false, 'message' => 'Por favor, completa todos los campos']);
            return;
        }

        $user = $this->userModel->usersearch($user_input);

        if ($user && password_verify($password, $user['usu_pass'])) {

            $_SESSION['user_id'] = (string) $user['_id'];
            $_SESSION['user_name'] = $user['usu_nameuser'];

            echo json_encode([
                'success' => true,
                'message' => '¡Bienvenido a LA CASACA!',
                'redirect_url' => '../Vista/index.html' 
            ]);

        } else {
            echo json_encode(['success' => false, 'message' => 'Usuario o contraseña incorrectos']);
        }
    }
}

$controller = new LoginController();
$controller->handleLogin();