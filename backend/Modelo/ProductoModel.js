class ProductoModel {
    constructor(db) {
        this.collection = db.collection('products');
    }

    async findByName(nameproduct) {
        return await this.collection.findOne({ nameproduct });
    }

    async findById(id) {
        return await this.collection.findOne({ _id: id });
    }

    async save(productData) {
        return await this.collection.insertOne(productData);
    }

    async getAll() {
        return await this.collection.find({}).sort({ _id: -1 }).toArray();
    }

    async updateStockById(id, amount) {
        return await this.collection.updateOne(
            { _id: id },
            { $inc: { stock: amount } }
        );
    }

    async deleteById(id) {
        return await this.collection.deleteOne({ _id: id });
    }
}

module.exports = ProductoModel;
