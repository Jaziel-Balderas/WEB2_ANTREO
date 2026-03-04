<?php
require_once '../Modelo/UserModel.php';

class RegisterController
{

    public function handleRegister()
    {
        header('Content-Type: application/json');

        $raw = file_get_contents("php://input");
        $data = json_decode($raw, true);

        if (!$data) {
            echo json_encode(['success' => false, 'message' => 'ERROR, no hay datos']);
            return;
        }

        $user = new UserModel();

        if (!empty($data['password'])) {
            $data['password'] = password_hash($data['password'], PASSWORD_BCRYPT);
        }

        $savedata = $user->save($data);

        // Si el Modelo confirma éxito, añadimos la ruta de redirección
        if ($savedata['success']) {
            $savedata['redirect'] = '../Vista/sign-In.html';
        }

        echo json_encode($savedata);
    }
}

$controller = new RegisterController();
$controller->handleRegister();