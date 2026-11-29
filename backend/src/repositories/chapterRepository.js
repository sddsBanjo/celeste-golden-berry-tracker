import vanillaChapters from "../../database/seed/vanillaChapters.js";
import { getDb } from "../config/database.js";
import { getNextSequence } from "./counterRepository.js";

const collectionName = "chapters";
const caseInsensitive = { locale: "en", strength: 2 };

function getCollection() {
    return getDb().collection(collectionName);
}

function toApiChapter(document) {
    if (!document) return null;

    const { _id, ...chapter } = document;
    return chapter;
}

export async function getAll({ origin, side, number } = {}) {
    const query = {};

    if (origin !== undefined) query.origin = origin;
    if (side !== undefined) query.side = side;
    if (number !== undefined) query.number = number;

    const chapters = await getCollection()
        .find(query, { collation: caseInsensitive })
        .sort({ id: 1 })
        .toArray();

    return chapters.map(toApiChapter);
}

export async function getById(id) {
    const chapter = await getCollection().findOne({ id });
    return toApiChapter(chapter);
}

export async function getByIdentifier(identifier, exceptionId) {
    const query = { identifier };

    if (exceptionId !== undefined) {
        query.id = { $ne: exceptionId };
    }

    const chapter = await getCollection().findOne(query, {
        collation: caseInsensitive
    });

    return toApiChapter(chapter);
}

export async function create(data) {
    const newChapter = {
        id: await getNextSequence("chapters"),
        identifier: data.identifier,
        name: data.name,
        origin: data.origin,
        number: data.number,
        side: data.side,
        created_at: new Date().toISOString()
    };

    await getCollection().insertOne({ ...newChapter });

    return newChapter;
}

export async function update(chapter, data) {
    const result = await getCollection().updateOne(
        { id: chapter.id },
        {
            $set: {
                identifier: data.identifier,
                name: data.name,
                origin: data.origin,
                number: data.number,
                side: data.side
            }
        }
    );

    if (result.matchedCount === 0) {
        return null;
    }

    return getById(chapter.id);
}

export async function remove(id) {
    const result = await getCollection().deleteOne({ id });
    return result.deletedCount === 1;
}

export function buildVanillaChapters() {
    const result = [];
    for (const { number, name, sides } of vanillaChapters) {
        for (const side of sides) {
            result.push({ identifier: `Celeste${number}${side}`, name, origin: "Celeste", number, side });
        }
    }
    return result;
}