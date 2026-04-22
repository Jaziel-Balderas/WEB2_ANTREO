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

    async save(userData) {
        return await this.collection.insertOne(userData);
    }
}

module.exports = UserModel;