<?php
require_once __DIR__ . '/../vendor/autoload.php';

function db()
{
    static $db = null;
    if ($db)
        return $db;

    try {
        $uri = "mongodb+srv://Jaziel070502:cinthia191225@webantreoii.gyazeux.mongodb.net/?retryWrites=true&w=majority";
        $client = new MongoDB\Client($uri);

        $db = $client->WEBII_ANTREO;
        return $db;
    } catch (Exception $e) {
        throw new Exception("Error de base de datos");
    }
}