import * as playthroughChapterRepository from "../repositories/playthroughChapterRepository.js";
import * as playthroughRepository from "../repositories/playthroughRepository.js";
import * as chapterRepository from "../repositories/chapterRepository.js";
import * as sessionRepository from "../repositories/sessionRepository.js";

export async function getAll(req, res) {
    const playthroughId = Number(req.params.id);

    const playthrough = await playthroughRepository.getById(playthroughId);
    if (!playthrough) {
        return res.status(404).json({
            error: `Couldn't find a playthrough of ID ${playthroughId}.`
        });
    }

    const associations = await playthroughChapterRepository.getAllByPlaythrough(playthroughId);

    const chapters = (
        await Promise.all(
            associations.map(async (association) => {
                const chapter = await chapterRepository.getById(association.chapter_id);
                if (!chapter) return null;

                return { ...chapter, playthrough_chapter_id: association.id };
            })
        )
    )
        .filter((chapter) => chapter !== null)
        .sort((a, b) => a.number - b.number || a.side.localeCompare(b.side));

    res.json(chapters);
}

export async function create(req, res) {
    const playthroughId = Number(req.params.id);
    const chapterId = Number(req.body.chapter_id);

    const playthrough = await playthroughRepository.getById(playthroughId);
    if (!playthrough) {
        return res.status(404).json({
            error: `Couldn't find a playthrough of ID ${playthroughId}.`
        });
    }

    const chapter = await chapterRepository.getById(chapterId);
    if (!chapter) {
        return res.status(404).json({
            error: `Couldn't find a chapter of ID ${chapterId}.`
        });
    }

    const existing = await playthroughChapterRepository.getByPlaythroughAndChapter(playthroughId, chapterId);
    if (existing) {
        return res.status(409).json({
            error: `Chapter ${chapterId} is already associated with playthrough ${playthroughId}.`
        });
    }

    const association = await playthroughChapterRepository.create({
        playthrough_id: playthroughId,
        chapter_id: chapterId
    });

    res.status(201).json(association);
}

export async function remove(req, res) {
    const playthroughId = Number(req.params.id);
    const chapterId = Number(req.params.chapterId);

    const playthrough = await playthroughRepository.getById(playthroughId);
    if (!playthrough) {
        return res.status(404).json({
            error: `Couldn't find a playthrough of ID ${playthroughId}.`
        });
    }

    const association = await playthroughChapterRepository.getByPlaythroughAndChapter(playthroughId, chapterId);
    if (!association) {
        return res.status(404).json({
            error: `Chapter ${chapterId} is not associated with playthrough ${playthroughId}.`
        });
    }

    // Cascade: remove the association's sessions
    await sessionRepository.removeByPlaythroughChapters([association.id]);
    await playthroughChapterRepository.remove(playthroughId, chapterId);

    res.status(204).send();
}