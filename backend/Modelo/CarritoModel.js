class CarritoModel {
    constructor(db) {
        this.collection = db.collection('carrito');
    }

    async getByUsername(username) {
        return await this.collection.find({ username }).sort({ createdAt: -1 }).toArray();
    }

    async findItem(username, productId) {
        return await this.collection.findOne({ username, productId });
    }

    async addItem(item) {
        return await this.collection.insertOne(item);
    }

    async updateQuantity(username, productId, quantity) {
        return await this.collection.updateOne(
            { username, productId },
            { $set: { qty: quantity } }
        );
    }

    async incrementQuantity(username, productId, quantity) {
        return await this.collection.updateOne(
            { username, productId },
            { $inc: { qty: quantity } }
        );
    }

    async removeItem(username, productId) {
        return await this.collection.deleteOne({ username, productId });
    }
}

module.exports = CarritoModel;
