class UserModel {
    constructor(db) {
        this.collection = db.collection('users');
    }

    async userInfo(username) {
        return await this.collection.findOne({ usu_nameuser: username });
    }

    async userSearch(email, username) {
        return await this.collection.findOne({
            $or: [
                { usu_nameuser: username },
                { usu_mail: email }
            ]
        });
    }
    async updateProfile(username, updateData) {
        // Es vital que 'usu_nameuser' coincida con tu campo en Mongo
        return await this.collection.updateOne(
            { usu_nameuser: username },
            {
                $set: {
                    usu_mail: updateData.usu_mail,
                    usu_photo: updateData.usu_photo,
                    usu_shipping_address: updateData.usu_shipping_address,
                    last_update: new Date()
                }
            }
        );
    }

    async save(userData) {
        return await this.collection.insertOne(userData);
    }
}

module.exports = UserModel;