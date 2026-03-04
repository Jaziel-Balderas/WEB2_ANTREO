Jaziel Alan Balderas Escobedo 1915016
Sofia Tanahiri Guzman De Leon 2071910
Gael Mauricio Garza Salaices 1946891
Valentin Alejandro Almaguer Bustos 2074473

LA CASACA es una plataforma especializada en lo deportivo, ofreciendo desde jerseys oficiales hasta calzado y accesorios de fútbol,
integrando un proceso completo de compra y seguimiento de logística


/****** CODIGO FUENTE BACKEND******/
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
