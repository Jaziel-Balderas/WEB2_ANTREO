<?php
require_once '../Config/DataBase.php';

class UserModel
{
    private $collection;

    public function __construct()
    {
        $this->collection = db()->users;
    }

    public function usersearch($email, $username)
    {
        return $this->collection->findOne([
            '$or' => [
                ['usu_nameuser' => $email],
                ['usu_mail' => $username]
            ]
        ]);
    }

    public function save($data)
    {
        return $this->collection->insertOne($data);
    }
}