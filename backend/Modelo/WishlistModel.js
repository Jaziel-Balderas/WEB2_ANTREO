class WishlistModel {
    constructor(db) {
        this.collection = db.collection('wishlist');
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

    async removeItem(username, productId) {
        return await this.collection.deleteOne({ username, productId });
    }
}

module.exports = WishlistModel;
