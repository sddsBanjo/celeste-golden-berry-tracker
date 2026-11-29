import { getDb } from "../config/database.js";
import { getNextSequence } from "./counterRepository.js";

const collectionName = "playthroughs";

function getCollection() {
    return getDb().collection(collectionName);
}

function toApiPlaythrough(document) {
    if (!document) return null;

    const { _id, ...playthrough } = document;
    return playthrough;
}

export async function getAll() {
    const playthroughs = await getCollection()
        .find({})
        .sort({ id: 1 })
        .toArray();

    return playthroughs.map(toApiPlaythrough);
}

export async function getById(id) {
    const playthrough = await getCollection().findOne({ id });
    return toApiPlaythrough(playthrough);
}

export async function create(data) {
    const newPlaythrough = {
        id: await getNextSequence("playthroughs"),
        name: data.name,
        description: data.description,
        created_at: new Date().toISOString()
    };

    await getCollection().insertOne({ ...newPlaythrough });

    return newPlaythrough;
}

export async function update(playthrough, data) {
    const result = await getCollection().updateOne(
        { id: playthrough.id },
        {
            $set: {
                name: data.name,
                description: data.description
            }
        }
    );

    if (result.matchedCount === 0) {
        return null;
    }

    return getById(playthrough.id);
}

export async function remove(id) {
    const result = await getCollection().deleteOne({ id });
    return result.deletedCount === 1;
}