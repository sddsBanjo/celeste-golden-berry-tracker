import * as chapterRepository from "../repositories/chapterRepository.js";
import * as playthroughChapterRepository from "../repositories/playthroughChapterRepository.js";
import * as sessionRepository from "../repositories/sessionRepository.js";

export async function getAll(req, res) {
    const { origin, side } = req.query;
    const number = req.query.number === undefined ? undefined : Number(req.query.number);

    const result = await chapterRepository.getAll({ origin, side, number });
    res.json(result);
}

export async function getById(req, res) {
    const id = Number(req.params.id);

    const chapter = await chapterRepository.getById(id);
    if (!chapter) {
        return res.status(404).json({
            error: `Couldn't find a chapter of ID ${id}.`
        });
    }

    res.json(chapter);
}

export async function create(req, res) {
    const identifier = req.body.identifier.trim();
    const name = req.body.name.trim();
    const origin = req.body.origin.trim();
    const { number } = req.body;
    const side = req.body.side.trim();

    const existing = await chapterRepository.getByIdentifier(identifier);
    if (existing) {
        return res.status(409).json({
            error: `A chapter with identifier '${existing.identifier}' already exists.`
        });
    }

    const newChapter = await chapterRepository.create({ identifier, name, origin, number, side });
    res.status(201).json(newChapter);
}

export async function update(req, res) {
    const id = Number(req.params.id);

    const chapter = await chapterRepository.getById(id);
    if (!chapter) {
        return res.status(404).json({
            error: `Couldn't find a chapter of ID ${id}.`
        });
    }

    const identifier = req.body.identifier.trim();

    const existing = await chapterRepository.getByIdentifier(identifier, id);
    if (existing) {
        return res.status(409).json({
            error: `A chapter with identifier '${existing.identifier}' already exists.`
        });
    }

    const updated = await chapterRepository.update(chapter, {
        identifier,
        name: req.body.name.trim(),
        origin: req.body.origin.trim(),
        number: req.body.number,
        side: req.body.side.trim()
    });

    res.json(updated);
}

export async function remove(req, res) {
    const id = Number(req.params.id);

    const removed = await chapterRepository.remove(id);
    if (!removed) {
        return res.status(404).json({
            error: `Couldn't find a chapter of ID ${id}.`
        });
    }

    // Cascade: remove the chapter's associations in every playthrough and their sessions
    const associationIds = (await playthroughChapterRepository.getAllByChapter(id)).map((association) => association.id);
    await sessionRepository.removeByPlaythroughChapters(associationIds);
    await playthroughChapterRepository.removeByIds(associationIds);

    res.status(204).send();
}