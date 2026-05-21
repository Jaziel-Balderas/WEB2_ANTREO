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

    async getAll() {
        return await this.collection.find({}).sort({ fecha: -1 }).toArray();
    }

    async updateStatus(pedido_id, status) {
        return await this.collection.updateOne(
            { pedido_id },
            { $set: { status } }
        );
    }
}

module.exports = PedidosModel;
