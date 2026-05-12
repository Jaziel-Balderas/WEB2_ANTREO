const ProductoModel = require('../Modelo/ProductoModel');

const saveProduct = async (req, res, db) => {
    try {
        const data = req.body;

        if (!data.nameproduct || !data.category || !data.price || !data.stock || !data.description) {
            return res.status(400).json({ success: false, message: 'Todos los campos son requeridos' });
        }

        const productModel = new ProductoModel(db);

        const exists = await productModel.findByName(data.nameproduct);
        if (exists) {
            return res.json({ success: false, message: 'El nombre del producto ya está en uso' });
        }

        if (data.photo_product && !data.photo_product.startsWith('data:image/')) {
            return res.status(400).json({ success: false, message: 'Formato de imagen inválido' });
        }

        const productData = {
            nameproduct: data.nameproduct,
            category: data.category,
            price: Number(data.price),
            stock: Number(data.stock),
            description: data.description,
            photo_product: data.photo_product || null,
        };

        const result = await productModel.save(productData);

        if (result.insertedId) {
            return res.json({ success: true, message: 'Producto registrado con éxito' });
        }
        return res.json({ success: false, message: 'No se pudo guardar el producto' });
    } catch (error) {
        console.error('Error en productos:', error.message);
        res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

const getProducts = async (req, res, db) => {
    try {
        const productModel = new ProductoModel(db);
        const products = await productModel.getAll();
        return res.json({ success: true, products });
    } catch (error) {
        console.error('Error al obtener productos:', error.message);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

const updateProductStock = async (req, res, db) => {
    try {
        const { id } = req.params;
        const { addStock } = req.body;

        if (!id) {
            return res.status(400).json({ success: false, message: 'ID del producto es requerido' });
        }

        const ObjectId = require('mongodb').ObjectId;
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'ID inválido' });
        }

        const quantity = Number(addStock);
        if (!Number.isInteger(quantity) || quantity === 0) {
            return res.status(400).json({ success: false, message: 'Ingresa una cantidad válida diferente de 0' });
        }

        const productModel = new ProductoModel(db);
        const product = await productModel.findById(new ObjectId(id));
        if (!product) {
            return res.status(404).json({ success: false, message: 'Producto no encontrado' });
        }

        const result = await productModel.updateStockById(new ObjectId(id), quantity);
        if (result.matchedCount === 0) {
            return res.status(404).json({ success: false, message: 'Producto no encontrado' });
        }

        const updatedProduct = await productModel.findById(new ObjectId(id));
        return res.json({ success: true, message: 'Inventario actualizado', stock: updatedProduct.stock });
    } catch (error) {
        console.error('Error al actualizar stock:', error.message);
        res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

const deleteProduct = async (req, res, db) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ success: false, message: 'ID del producto es requerido' });
        }

        const ObjectId = require('mongodb').ObjectId;
        
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'ID inválido' });
        }

        const productModel = new ProductoModel(db);
        const result = await productModel.deleteById(new ObjectId(id));

        if (result.deletedCount > 0) {
            return res.json({ success: true, message: 'Producto eliminado correctamente' });
        } else {
            return res.json({ success: false, message: 'Producto no encontrado' });
        }
    } catch (error) {
        console.error('Error al eliminar producto:', error.message);
        res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

module.exports = { saveProduct, getProducts, deleteProduct, updateProductStock };