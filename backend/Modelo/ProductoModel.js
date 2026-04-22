class ProductoModel {
    constructor(db) {
        this.collection = db.collection('products');
    }

    async findByName(nameproduct) {
        return await this.collection.findOne({ nameproduct });
    }

    async save(productData) {
        return await this.collection.insertOne(productData);
    }

    async getAll() {
        return await this.collection.find({}).sort({ _id: -1 }).toArray();
    }
}

module.exports = ProductoModel;
