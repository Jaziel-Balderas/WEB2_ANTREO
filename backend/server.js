    const express = require('express');
    const cors = require('cors');
    const connectDB = require('./Config/DataBase');
    const { registerUser } = require('./Controlador/RegisterController');
    const { handleLogin } = require('./Controlador/LoginController');
    const { getUser, updateUser, changePassword } = require('./Controlador/UserController');
    const { saveProduct, getProducts, deleteProduct, updateProductStock } = require('./Controlador/ProductosController');
    const { addWishlistItem, getWishlist, removeWishlistItem } = require('./Controlador/WishlistController');
    const { addCartItem, getCart, updateCartItemQty, removeCartItem } = require('./Controlador/CarritoController');
    const { realizarCompra, getPedidosPendientes, getHistorialCompras, getAllPedidos, updatePedidoStatus } = require('./Controlador/PedidosController');
    const { getVentasMensual, getTopVendidos, getAuditoriaInventario, getBajoStock } = require('./Controlador/ReportesController');

    const app = express();
    app.use(cors());
    app.use(express.json({ limit: '50mb' }));

    // Manual CORS handling for preflight
    app.use((req, res, next) => {
        res.header('Access-Control-Allow-Origin', '*');
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
        if (req.method === 'OPTIONS') {
            res.sendStatus(200);
        } else {
            next();
        }
    });

    // Log all requests
    app.use((req, res, next) => {
        console.log(req.method, req.url);
        next();
    });

    let db;

    connectDB().then(database => {
        db = database;

        app.post('/registro', (req, res) => registerUser(req, res, db));
        app.post('/login', (req, res) => handleLogin(req, res, db));
        app.get('/profile/:username', (req, res) => getUser(req, res, db));
        app.post('/products', (req, res) => saveProduct(req, res, db));
        app.get('/products', (req, res) => getProducts(req, res, db));
        app.put('/products/:id/stock', (req, res) => updateProductStock(req, res, db));
        app.post('/wishlist', (req, res) => addWishlistItem(req, res, db));
        app.get('/wishlist/:username', (req, res) => getWishlist(req, res, db));
        app.delete('/wishlist/:username/:productId', (req, res) => removeWishlistItem(req, res, db));
        app.post('/cart', (req, res) => addCartItem(req, res, db));
        app.get('/cart/:username', (req, res) => getCart(req, res, db));
        app.put('/cart/:username/:productId', (req, res) => updateCartItemQty(req, res, db));
        app.delete('/cart/:username/:productId', (req, res) => removeCartItem(req, res, db));
        app.delete('/products/:id', (req, res) => deleteProduct(req, res, db));
        app.post('/pedidos', (req, res) => realizarCompra(req, res, db));
        app.get('/pedidos/pendientes/:username', (req, res) => getPedidosPendientes(req, res, db));
        app.get('/pedidos/historial/:username', (req, res) => getHistorialCompras(req, res, db));
        app.put('/profile/update/:username', (req, res) => {
            console.log('PUT request to /profile/update/:username', req.params.username, req.body);
            updateUser(req, res, db);
        });
        app.get('/admin/pedidos', (req, res) => getAllPedidos(req, res, db));
        app.put('/admin/pedidos/:pedido_id/status', (req, res) => updatePedidoStatus(req, res, db));
        app.get('/reportes/ventas-mensual', (req, res) => getVentasMensual(req, res, db));
        app.get('/reportes/top-vendidos', (req, res) => getTopVendidos(req, res, db));
        app.get('/reportes/auditoria-inventario', (req, res) => getAuditoriaInventario(req, res, db));
        app.get('/reportes/bajo-stock', (req, res) => getBajoStock(req, res, db));
        app.put('/profile/change-password/:username', (req, res) => {
            console.log('PUT request to /profile/change-password/:username', req.params.username);
            changePassword(req, res, db);
        });
        app.listen(3000, () => {
            console.log("Servidor corriendo en http://localhost:3000");
        });
    }).catch(err => {
        console.error("Error al conectar la base de datos:", err);
    });