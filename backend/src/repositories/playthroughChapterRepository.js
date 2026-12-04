import { getDb } from "../config/database.js";
import { getNextSequence } from "./counterRepository.js";

const collectionName = "playthrough_chapters";

function getCollection() {
    return getDb().collection(collectionName);
}

function toApiAssociation(document) {
    if (!document) return null;

    const { _id, ...association } = document;
    return association;
}

export async function getAllByPlaythrough(playthroughId) {
    const associations = await getCollection()
        .find({ playthrough_id: playthroughId })
        .sort({ id: 1 })
        .toArray();

    return associations.map(toApiAssociation);
}

export async function getAllByChapter(chapterId) {
    const associations = await getCollection()
        .find({ chapter_id: chapterId })
        .sort({ id: 1 })
        .toArray();

    return associations.map(toApiAssociation);
}

export async function getByPlaythroughAndChapter(playthroughId, chapterId) {
    const association = await getCollection().findOne({
        playthrough_id: playthroughId,
        chapter_id: chapterId
    });

    return toApiAssociation(association);
}

export async function getById(id) {
    const association = await getCollection().findOne({ id });
    return toApiAssociation(association);
}

export async function create(data) {
    const newAssociation = {
        id: await getNextSequence("playthrough_chapters"),
        playthrough_id: data.playthrough_id,
        chapter_id: data.chapter_id,
        created_at: new Date().toISOString()
    };

    await getCollection().insertOne({ ...newAssociation });

    return newAssociation;
}

export async function remove(playthroughId, chapterId) {
    const result = await getCollection().deleteOne({
        playthrough_id: playthroughId,
        chapter_id: chapterId
    });

    return result.deletedCount === 1;
}

export async function removeByIds(ids) {
    if (ids.length === 0) return 0;

    const result = await getCollection().deleteMany({ id: { $in: ids } });
    return result.deletedCount;
}