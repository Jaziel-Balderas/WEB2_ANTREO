<?php
require_once '../Config/DataBase.php';

class UserModel
{
    private $table = 'users';

    public $username;
    public $fullname;
    public $birthdate;
    public $gender;
    public $country;
    public $nationality;
    public $email;
    public $password;
    public $photo;

    public function findByCredentials($input)
    {
        $db = db(); // Tu función de database.php
        try {
            // Seleccionamos los campos necesarios para la sesión y validación
            $sql = "SELECT usu_id, usu_nameuser, usu_pass 
                    FROM {$this->table} 
                    WHERE usu_nameuser = ? OR usu_mail = ? 
                    LIMIT 1";

            $stmt = $db->prepare($sql);
            $stmt->execute([$input, $input]);

            return $stmt->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            return false;
        }
    }
    public function save()
    {
        $db = db();

        try {
            $sql = "CALL sp_registrar_usuario(?, ?, ?, ?, ?, ?, ?, ?, ?, @p_mensaje)";
            $stmt = $db->prepare($sql);

            $stmt->execute([
                $this->username,
                $this->fullname,
                $this->birthdate,
                $this->gender,
                $this->country,
                $this->nationality,
                $this->email,
                $this->password,
                $this->photo
            ]);

            $stmt->closeCursor();

            $result = $db->query("SELECT @p_mensaje AS mensaje")->fetch();
            $mensaje = $result['mensaje'];

            return [
                'success' => (strpos($mensaje, 'ERROR') === false),
                'message' => $mensaje
            ];

        } catch (PDOException $e) {
            return [
                'success' => false,
                'message' => 'Error de base de datos: ' . $e->getMessage()
            ];
        }
    }
}