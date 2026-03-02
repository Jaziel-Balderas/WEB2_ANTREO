<?php
require_once '../Modelo/UserModel.php';

class RegisterController
{
    public function handleRegister()
    {
        header('Content-Type: application/json');

        $input = json_decode(file_get_contents("php://input"), true);

        if (!$input) {
            echo json_encode(['success' => false, 'message' => 'Datos inválidos']);
            return;
        }

        $user = new UserModel();

        $user->username = trim($input['username'] ?? '');
        $user->fullname = trim($input['fullname'] ?? '');
        $user->birthdate = $input['birthdate'] ?? '';
        $user->gender = $input['gen'] ?? '';
        $user->country = trim($input['country'] ?? '');
        $user->nationality = trim($input['nationality'] ?? '');
        $user->email = trim($input['email'] ?? '');
        $user->password = password_hash($input['password'] ?? '', PASSWORD_BCRYPT);

        if (!empty($input['photo'])) {
            $user->photo = base64_decode(preg_replace('#^data:image/\w+;base64,#i', '', $input['photo']));
        }

        $response = $user->save();

        if ($response['success']) {
            $response['redirect_url'] = '../Vista/sign-In.html';
        }

        echo json_encode($response);
    }
}

$controller = new RegisterController();
$controller->handleRegister();