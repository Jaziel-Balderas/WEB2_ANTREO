const PedidosModel = require('../Modelo/PedidosModel');
const DetallePedidosModel = require('../Modelo/DetallePedidosModel');
const CarritoModel = require('../Modelo/CarritoModel');
const ProductoModel = require('../Modelo/ProductoModel');
const { ObjectId } = require('mongodb');

function generarPedidoId() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `ANT-${num}`;
}

async function realizarCompra(req, res, db) {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({ success: false, message: 'Falta el usuario' });
    }

    const pedidosModel = new PedidosModel(db);
    const detalleModel = new DetallePedidosModel(db);
    const carritoModel = new CarritoModel(db);
    const productoModel = new ProductoModel(db);

    try {
        const items = await carritoModel.getByUsername(username);

        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: 'El carrito está vacío' });
        }

        const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);
        const pedido_id = generarPedidoId();

        const pedido = {
            pedido_id,
            username,
            fecha: new Date(),
            total,
            status: 'Pago confirmado',
        };

        await pedidosModel.create(pedido);

        const detalles = items.map((item) => ({
            pedido_id,
            productId: item.productId,
            nameproduct: item.nameproduct,
            category: item.category,
            price: item.price,
            qty: item.qty,
        }));

        await detalleModel.createMany(detalles);

        // Descontar stock por cada producto comprado
        for (const item of items) {
            try {
                await productoModel.updateStockById(new ObjectId(item.productId), -item.qty);
            } catch (e) {
                console.error(`No se pudo descontar stock del producto ${item.productId}:`, e.message);
            }
        }

        // Limpiar carrito
        for (const item of items) {
            await carritoModel.removeItem(username, item.productId);
        }

        return res.json({ success: true, pedido_id, total });
    } catch (err) {
        console.error('Error al realizar compra:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

async function getPedidosPendientes(req, res, db) {
    const { username } = req.params;

    const pedidosModel = new PedidosModel(db);
    const detalleModel = new DetallePedidosModel(db);

    try {
        const pedidos = await pedidosModel.getPendingByUsername(username);

        const pedidosConDetalle = await Promise.all(
            pedidos.map(async (pedido) => {
                const detalles = await detalleModel.getByPedidoId(pedido.pedido_id);
                return { ...pedido, detalles };
            })
        );

        return res.json({ success: true, pedidos: pedidosConDetalle });
    } catch (err) {
        console.error('Error al obtener pedidos pendientes:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

async function getHistorialCompras(req, res, db) {
    const { username } = req.params;

    const pedidosModel = new PedidosModel(db);
    const detalleModel = new DetallePedidosModel(db);

    try {
        const pedidos = await pedidosModel.getByUsername(username);

        const pedidosConDetalle = await Promise.all(
            pedidos.map(async (pedido) => {
                const detalles = await detalleModel.getByPedidoId(pedido.pedido_id);
                return { ...pedido, detalles };
            })
        );

        return res.json({ success: true, pedidos: pedidosConDetalle });
    } catch (err) {
        console.error('Error al obtener historial:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

const VALID_STATUSES = ['Pago confirmado', 'Procesado', 'Empaquetando', 'Enviandose', 'Entregado'];

async function getAllPedidos(req, res, db) {
    const pedidosModel = new PedidosModel(db);
    const detalleModel = new DetallePedidosModel(db);

    try {
        const pedidos = await pedidosModel.getAll();

        const pedidosConDetalle = await Promise.all(
            pedidos.map(async (pedido) => {
                const detalles = await detalleModel.getByPedidoId(pedido.pedido_id);
                return { ...pedido, detalles };
            })
        );

        return res.json({ success: true, pedidos: pedidosConDetalle });
    } catch (err) {
        console.error('Error al obtener todos los pedidos:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

async function updatePedidoStatus(req, res, db) {
    const { pedido_id } = req.params;
    const { status } = req.body;

    if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, message: 'Estatus no valido' });
    }

    const pedidosModel = new PedidosModel(db);

    try {
        const result = await pedidosModel.updateStatus(pedido_id, status);
        if (result.modifiedCount > 0) {
            return res.json({ success: true, message: 'Estatus actualizado' });
        }
        return res.json({ success: false, message: 'No se encontro el pedido' });
    } catch (err) {
        console.error('Error al actualizar estatus:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

module.exports = { realizarCompra, getPedidosPendientes, getHistorialCompras, getAllPedidos, updatePedidoStatus };
