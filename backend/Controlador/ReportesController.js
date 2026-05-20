async function getVentasMensual(req, res, db) {
    try {
        const result = await db.collection('pedidos').aggregate([
            {
                $group: {
                    _id: { year: { $year: '$fecha' }, month: { $month: '$fecha' } },
                    totalVentas: { $sum: '$total' },
                    numPedidos: { $sum: 1 }
                }
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 12 }
        ]).toArray();

        const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                       'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

        const data = result.map(r => ({
            mes: `${meses[r._id.month - 1]} ${r._id.year}`,
            numPedidos: r.numPedidos,
            totalVentas: r.totalVentas
        }));

        return res.json({ success: true, data });
    } catch (err) {
        console.error('Error en reporte ventas mensual:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

async function getTopVendidos(req, res, db) {
    try {
        const result = await db.collection('detalle_pedidos').aggregate([
            {
                $group: {
                    _id: '$nameproduct',
                    categoria: { $first: '$category' },
                    totalVendidos: { $sum: '$qty' },
                    totalIngresos: { $sum: { $multiply: ['$price', '$qty'] } }
                }
            },
            { $sort: { totalVendidos: -1 } },
            { $limit: 5 }
        ]).toArray();

        const data = result.map(r => ({
            producto: r._id,
            categoria: r.categoria,
            totalVendidos: r.totalVendidos,
            totalIngresos: r.totalIngresos
        }));

        return res.json({ success: true, data });
    } catch (err) {
        console.error('Error en reporte top vendidos:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

async function getAuditoriaInventario(req, res, db) {
    try {
        const result = await db.collection('products').find({}).sort({ nameproduct: 1 }).toArray();

        const data = result.map(p => ({
            producto: p.nameproduct,
            categoria: p.category,
            stockSistema: p.stock,
            precio: p.price
        }));

        return res.json({ success: true, data });
    } catch (err) {
        console.error('Error en reporte auditoria inventario:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

async function getBajoStock(req, res, db) {
    try {
        const result = await db.collection('products').find({ stock: { $lte: 5 } }).sort({ stock: 1 }).toArray();

        const data = result.map(p => ({
            producto: p.nameproduct,
            categoria: p.category,
            stockActual: p.stock,
            precio: p.price,
            alerta: p.stock === 0 ? 'SIN STOCK' : 'CRITICO'
        }));

        return res.json({ success: true, data });
    } catch (err) {
        console.error('Error en reporte bajo stock:', err);
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
}

module.exports = { getVentasMensual, getTopVendidos, getAuditoriaInventario, getBajoStock };
