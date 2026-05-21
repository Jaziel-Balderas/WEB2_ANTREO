class DetallePedidosModel {
    constructor(db) {
        this.collection = db.collection('detalle_pedidos');
    }

    async createMany(detalles) {
        return await this.collection.insertMany(detalles);
    }

    async getByPedidoId(pedido_id) {
        return await this.collection.find({ pedido_id }).toArray();
    }
}

module.exports = DetallePedidosModel;
