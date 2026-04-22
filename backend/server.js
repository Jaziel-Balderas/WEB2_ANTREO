const express = require('express');
const cors = require('cors');
const connectDB = require('./Config/DataBase');
const { registerUser } = require('./Controlador/RegisterController');
const { handleLogin } = require('./Controlador/LoginController');
const { getUser } = require('./Controlador/UserController');
const { saveProduct, getProducts } = require('./Controlador/ProductosController');

const app = express();
app.use(cors());
app.use(express.json({ limit: '8mb' }));

let db;

connectDB().then(database => {
    db = database;

    app.post('/registro', (req, res) => registerUser(req, res, db));
    app.post('/login', (req, res) => handleLogin(req, res, db));
    app.get('/profile/:username', (req, res) => getUser(req, res, db));
    app.post('/products', (req, res) => saveProduct(req, res, db));
    app.get('/products', (req, res) => getProducts(req, res, db));
    app.listen(3000, () => {
        console.log("Servidor corriendo en http://localhost:3000");
    });
}).catch(err => {
    console.error("Error al conectar la base de datos:", err);
});