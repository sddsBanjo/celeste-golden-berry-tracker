import { dbConnect, dbDisconnect } from "../../src/config/database.js";
import * as chapterRepository from "../../src/repositories/chapterRepository.js";

process.loadEnvFile();

async function seed() {
    await dbConnect();

    let created = 0;
    for (const chapter of chapterRepository.buildVanillaChapters()) {
        const existing = await chapterRepository.getByIdentifier(chapter.identifier);
        if (!existing) {
            await chapterRepository.create(chapter);
            created++;
        }
    }

    console.log(`Vanilla chapters seeded: ${created} created, ${chapterRepository.buildVanillaChapters().length - created} already existed.`);
}

try {
    await seed();
} catch (error) {
    console.error("Failed to seed the database:", error);
    process.exitCode = 1;
} finally {
    await dbDisconnect();
}
