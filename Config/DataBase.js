const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017";

const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();
        const db = client.db("WEBIIANTREO");
        console.log("Conectado");
        return db;
    } catch (error) {
        console.error("Error de conexión:", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;