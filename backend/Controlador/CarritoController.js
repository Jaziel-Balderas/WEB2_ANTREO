const CarritoModel = require('../Modelo/CarritoModel');

const addCartItem = async (req, res, db) => {
    try {
        const { username, productId, nameproduct, category, price, photo_product, qty } = req.body;

        if (!username || !productId) {
            return res.status(400).json({ success: false, message: 'Usuario y producto son requeridos' });
        }

        const cartModel = new CarritoModel(db);
        const existing = await cartModel.findItem(username, productId);

        if (existing) {
            const newQty = existing.qty + (Number(qty) || 1);
            await cartModel.updateQuantity(username, productId, newQty);
            return res.json({ success: true, message: 'Cantidad actualizada en el carrito', qty: newQty });
        }

        const result = await cartModel.addItem({
            username,
            productId,
            nameproduct,
            category,
            price: Number(price) || 0,
            photo_product: photo_product || null,
            qty: Number(qty) || 1,
            createdAt: new Date(),
        });

        if (result.insertedId) {
            return res.json({ success: true, message: 'Producto añadido al carrito' });
        }

        return res.json({ success: false, message: 'No se pudo guardar el producto en el carrito' });
    } catch (error) {
        console.error('Error en carrito:', error.message);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

const getCart = async (req, res, db) => {
    try {
        const { username } = req.params;

        if (!username) {
            return res.status(400).json({ success: false, message: 'Usuario es requerido' });
        }

        const cartModel = new CarritoModel(db);
        const items = await cartModel.getByUsername(username);

        return res.json({ success: true, items });
    } catch (error) {
        console.error('Error al obtener carrito:', error.message);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

const updateCartItemQty = async (req, res, db) => {
    try {
        const { username, productId } = req.params;
        const { qty } = req.body;

        const quantity = Number(qty);
        if (!username || !productId || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({ success: false, message: 'Usuario, producto y cantidad válidos son requeridos' });
        }

        const cartModel = new CarritoModel(db);
        const result = await cartModel.updateQuantity(username, productId, quantity);

        if (result.matchedCount === 0) {
            return res.status(404).json({ success: false, message: 'Producto no encontrado en el carrito' });
        }

        return res.json({ success: true, message: 'Cantidad actualizada' });
    } catch (error) {
        console.error('Error al actualizar carrito:', error.message);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

const removeCartItem = async (req, res, db) => {
    try {
        const { username, productId } = req.params;

        if (!username || !productId) {
            return res.status(400).json({ success: false, message: 'Usuario y producto son requeridos' });
        }

        const cartModel = new CarritoModel(db);
        const result = await cartModel.removeItem(username, productId);

        if (result.deletedCount > 0) {
            return res.json({ success: true, message: 'Producto eliminado del carrito' });
        }

        return res.status(404).json({ success: false, message: 'Producto no encontrado en el carrito' });
    } catch (error) {
        console.error('Error al eliminar carrito:', error.message);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

module.exports = { addCartItem, getCart, updateCartItemQty, removeCartItem };
