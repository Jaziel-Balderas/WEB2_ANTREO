<?php
require_once '../Modelo/UserModel.php';

class RegisterController
{

    public function RegisterUser()
    {
        header('Content-Type: application/json');

        $raw = file_get_contents("php://input");
        $data = json_decode($raw, true);

        if (!$data) {
            echo json_encode(['success' => false, 'message' => 'No se recibieron datos']);
            return;
        }

        $userModel = new UserModel();

        $exists = $userModel->usersearch($data['usu_mail'], $data['usu_nameuser']);

        if ($exists) {
            if ($exists['usu_nameuser'] === $data['usu_nameuser']) {
                echo json_encode(['success' => false, 'message' => 'El nombre de usuario ya está en uso']);
                return;
            }

            if ($exists['usu_mail'] === $data['usu_mail']) {
                echo json_encode(['success' => false, 'message' => 'El correo electrónico ya está registrado']);
                return;
            }
        }

        $data['usu_pass'] = password_hash($data['usu_pass'], PASSWORD_BCRYPT);

        $result = $userModel->save($data);

        if ($result->getInsertedCount() > 0) {
            echo json_encode([
                'success' => true,
                'message' => 'Registro exitoso',
                'redirect_url' => 'sign-In.html'
            ]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al guardar en la base de datos']);
        }
    }
}

$controller = new RegisterController();
$controller->RegisterUser();