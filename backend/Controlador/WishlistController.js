const WishlistModel = require('../Modelo/WishlistModel');

const addWishlistItem = async (req, res, db) => {
    try {
        const { username, productId, nameproduct, category, price, photo_product } = req.body;

        if (!username || !productId) {
            return res.status(400).json({ success: false, message: 'Usuario y producto son requeridos' });
        }

        const wishlistModel = new WishlistModel(db);
        const existing = await wishlistModel.findItem(username, productId);

        if (existing) {
            return res.json({ success: false, message: 'El producto ya está en tu wishlist' });
        }

        const result = await wishlistModel.addItem({
            username,
            productId,
            nameproduct,
            category,
            price: Number(price) || 0,
            photo_product: photo_product || null,
            createdAt: new Date(),
        });

        if (result.insertedId) {
            return res.json({ success: true, message: 'Producto añadido a tu wishlist' });
        }

        return res.json({ success: false, message: 'No se pudo guardar el producto en wishlist' });
    } catch (error) {
        console.error('Error en wishlist:', error.message);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

const getWishlist = async (req, res, db) => {
    try {
        const { username } = req.params;

        if (!username) {
            return res.status(400).json({ success: false, message: 'Usuario es requerido' });
        }

        const wishlistModel = new WishlistModel(db);
        const items = await wishlistModel.getByUsername(username);

        return res.json({ success: true, items });
    } catch (error) {
        console.error('Error al obtener wishlist:', error.message);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

const removeWishlistItem = async (req, res, db) => {
    try {
        const { username, productId } = req.params;

        if (!username || !productId) {
            return res.status(400).json({ success: false, message: 'Usuario y producto son requeridos' });
        }

        const wishlistModel = new WishlistModel(db);
        const result = await wishlistModel.removeItem(username, productId);

        if (result.deletedCount > 0) {
            return res.json({ success: true, message: 'Producto eliminado de la wishlist' });
        }

        return res.json({ success: false, message: 'Producto no encontrado en la wishlist' });
    } catch (error) {
        console.error('Error al eliminar wishlist:', error.message);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

module.exports = { addWishlistItem, getWishlist, removeWishlistItem };
