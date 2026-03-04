<?php
require_once '../Config/DataBase.php';

class UserModel
{
    protected $db;

    public function __construct()
    {
        $this->db = db()->users;
    }

    public function save($data)
    {
        try {
            $usersdata = [
                "usu_nameuser" => $data['username'] ?? '',
                "usu_name" => $data['fullname'] ?? '',
                "usu_birth" => $data['birthdate'] ?? '',
                "usu_gen" => $data['gen'] ?? '',
                "usu_country" => $data['country'] ?? '',
                "usu_nationality" => $data['nationality'] ?? '',
                "usu_mail" => $data['email'] ?? '',
                "usu_pass" => $data['password'],
                "usu_photo" => $data['photo'] ?? null,
                "direccion_envio" => $data['shipping_address'] ?? ''
            ];

            $uservalidacion = $this->db->findOne([
                '$or' => [
                    ['usu_nameuser' => $usersdata['usu_nameuser']],
                    ['usu_mail' => $usersdata['usu_mail']]
                ]
            ]);

            if ($uservalidacion) {
                return ['success' => false, 'message' => 'Usuario o Email ya registrado'];
            }

            $this->db->insertOne($usersdata);
            return ['success' => true, 'message' => 'Registro exitoso'];

        } catch (Exception $e) {
            return ['success' => false, 'message' => $e->getMessage()];
        }
    }
    public function usersearch($input)
    {
        try {
            return $this->db->findOne([
                '$or' => [
                    ['usu_nameuser' => $input],
                    ['usu_mail' => $input]
                ]
            ]);
        } catch (Exception $e) {
            return null;
        }
    }
}