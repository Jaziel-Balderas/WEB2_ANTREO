<?php
require_once '../Config/DataBase.php';

class UserModel
{
    private $table = 'users';
    public function findByCredentials($input)
    {
        $db = db();
        $stmt = $db->prepare("SELECT usu_id, usu_nameuser, usu_pass FROM {$this->table} WHERE usu_nameuser = ? OR usu_mail = ?");
        $stmt->execute([$input, $input]);

        return $stmt->fetch(PDO::FETCH_ASSOC); // Retorna array o false
    }
    public function registerUser($data)
    {
        $db = db();

        try {
            $sql = "CALL sp_registrar_usuario(?, ?, ?, ?, ?, ?, ?, ?, ?, @p_mensaje)";
            $stmt = $db->prepare($sql);
            $stmt->execute([
                $data['username'],
                $data['fullname'],
                $data['birthdate'],
                $data['gender'],
                $data['country'],
                $data['nationality'],
                $data['email'],
                $data['password'],
                $data['photo']
            ]);

            $stmt->closeCursor();

            $result = $db->query("SELECT @p_mensaje AS mensaje")->fetch();
            $mensaje = $result['mensaje'];

            if (strpos($mensaje, 'ERROR') !== false) {
                return ['success' => false, 'message' => $mensaje];
            }

            return ['success' => true, 'message' => $mensaje];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Error de DB: ' . $e->getMessage()];
        }
    }
}