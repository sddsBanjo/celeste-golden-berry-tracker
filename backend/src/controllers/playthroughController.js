import * as playthroughRepository from "../repositories/playthroughRepository.js";
import * as playthroughChapterRepository from "../repositories/playthroughChapterRepository.js";
import * as sessionRepository from "../repositories/sessionRepository.js";

export async function getAll(req, res) {
    const playthroughs = await playthroughRepository.getAll();
    res.json(playthroughs);
}

export async function getById(req, res) {
    const id = Number(req.params.id);

    const playthrough = await playthroughRepository.getById(id);
    if (!playthrough) {
        return res.status(404).json({
            error: `Couldn't find a playthrough of ID ${id}.`
        });
    }

    res.json(playthrough);
}

export async function create(req, res) {
    const name = req.body.name.trim();
    const description = (req.body.description ?? "").trim();

    const newPlaythrough = await playthroughRepository.create({name, description});

    res.status(201).json(newPlaythrough);
}

export async function update(req, res) {
    const id = Number(req.params.id);

    const playthrough = await playthroughRepository.getById(id);
    if (!playthrough) {
        return res.status(404).json({
            error: `Couldn't find a playthrough of ID ${id}.`
        });
    }

    const name = req.body.name.trim();
    const description = (req.body.description ?? "").trim();

    const updated = await playthroughRepository.update(playthrough, {name, description});
    if (!updated) {
        return res.status(404).json({
            error: `Couldn't find a playthrough of ID ${id}.`
        });
    }

    res.json(updated);
}

export async function remove(req, res) {
    const id = Number(req.params.id);

    const removed = await playthroughRepository.remove(id);
    if (!removed) {
        return res.status(404).json({
            error: `Couldn't find a playthrough of ID ${id}.`
        });
    }

    // Cascade: remove the playthrough's chapter associations and their sessions
    const associationIds = (await playthroughChapterRepository.getAllByPlaythrough(id)).map((association) => association.id);
    await sessionRepository.removeByPlaythroughChapters(associationIds);
    await playthroughChapterRepository.removeByIds(associationIds);

    res.status(204).send();
}