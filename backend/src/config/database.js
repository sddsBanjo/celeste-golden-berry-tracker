import { MongoClient } from "mongodb";

let client;
let db;

export async function dbConnect() {
    if (db) {
        return db;
    }

    const uri = process.env.MONGODB_URI;
    const dbName = process.env.MONGODB_DATABASE;
    if (!uri || !dbName) {
        throw new Error("MONGODB_URI and MONGODB_DATABASE must be defined in the .env file.");
    }

    client = new MongoClient(uri);
    await client.connect();
    db = client.db(dbName);
    return db;
}

export async function dbDisconnect() {
    if (client) {
        await client.close();
        client = null;
        db = null;
    }
}

export function getDb() {
    if (!db) {
        throw new Error("MongoDB is not connected.");
    }

    return db;
}