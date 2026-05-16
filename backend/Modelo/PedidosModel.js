class PedidosModel {
    constructor(db) {
        this.collection = db.collection('pedidos');
    }

    async create(pedido) {
        return await this.collection.insertOne(pedido);
    }

    async getPendingByUsername(username) {
        return await this.collection
            .find({ username, status: { $ne: 'Entregado' } })
            .sort({ fecha: -1 })
            .toArray();
    }

    async getByUsername(username) {
        return await this.collection
            .find({ username })
            .sort({ fecha: -1 })
            .toArray();
    }
}

module.exports = PedidosModel;
