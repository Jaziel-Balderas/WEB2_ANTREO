const express = require('express');
const cors = require('cors');
const connectDB = require('./Config/DataBase'); 
const { registerUser } = require('./Controlador/RegisterController'); 
const { handleLogin } = require('./Controlador/LoginController'); // 

const app = express();
app.use(cors());
app.use(express.json());

let db;

connectDB().then(database => {
    db = database;

    app.post('/registro', (req, res) => registerUser(req, res, db));
    app.post('/login', (req, res) => handleLogin(req, res, db));

    app.listen(3000, () => {
        console.log("🚀 Servidor corriendo en http://localhost:3000");
    });
}).catch(err => {
    console.error("Error al conectar la base de datos:", err);
});