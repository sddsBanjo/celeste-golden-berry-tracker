import { getDb } from "../config/database.js";

export async function getNextSequence(sequenceName) {
    const counter = await getDb()
        .collection("counters")
        .findOneAndUpdate(
            { _id: sequenceName },
            { $inc: { sequence_value: 1 } },
            {
                upsert: true,
                returnDocument: "after",
                includeResultMetadata: false
            }
        );

    if (!counter) {
        throw new Error(`Could not get the next sequence for '${sequenceName}'.`);
    }

    return counter.sequence_value;
}