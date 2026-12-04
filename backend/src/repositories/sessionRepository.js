import { getDb } from "../config/database.js";
import { getNextSequence } from "./counterRepository.js";

const collectionName = "sessions";

function getCollection() {
    return getDb().collection(collectionName);
}

function toApiSession(document) {
    if (!document) return null;

    const { _id, ...session } = document;
    return session;
}

export async function getAll({ playthrough_chapter_id } = {}) {
    const query = {};

    if (playthrough_chapter_id !== undefined) {
        query.playthrough_chapter_id = playthrough_chapter_id;
    }

    const sessions = await getCollection()
        .find(query)
        .sort({ id: 1 })
        .toArray();

    return sessions.map(toApiSession);
}

export async function getById(id) {
    const session = await getCollection().findOne({ id });
    return toApiSession(session);
}

export async function create(data) {
    const newSession = {
        id: await getNextSequence("sessions"),
        playthrough_chapter_id: data.playthrough_chapter_id,
        played_at: data.played_at,
        duration_seconds: data.duration_seconds,
        deaths: data.deaths,
        completed: data.completed,
        created_at: new Date().toISOString()
    };

    await getCollection().insertOne({ ...newSession });

    return newSession;
}

export async function remove(id) {
    const result = await getCollection().deleteOne({ id });
    return result.deletedCount === 1;
}

export async function removeByPlaythroughChapters(playthroughChapterIds) {
    if (playthroughChapterIds.length === 0) return 0;

    const result = await getCollection().deleteMany({
        playthrough_chapter_id: { $in: playthroughChapterIds }
    });

    return result.deletedCount;
}