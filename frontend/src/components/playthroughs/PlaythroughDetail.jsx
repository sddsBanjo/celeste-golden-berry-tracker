import { useEffect, useState } from 'react'
import {
  addPlaythroughChapter,
  getPlaythrough,
  listChapters,
  listPlaythroughChapters,
  removePlaythroughChapter
} from '../../api'
import { StatusMessage } from '../StatusMessage'
import { ChapterSessions } from '../sessions/ChapterSessions'

function sortChapters(chapters) {
  return [...chapters].sort((a, b) => a.number - b.number || a.side.localeCompare(b.side))
}

export function PlaythroughDetail({ playthroughId, onBack }) {
  const [playthrough, setPlaythrough] = useState(null)
  const [chapters, setChapters] = useState([])
  const [catalog, setCatalog] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionError, setActionError] = useState(null)
  const [chapterToAdd, setChapterToAdd] = useState('')
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const opcoes = { signal: controller.signal }

    async function load() {
      try {
        setLoading(true)
        setError(null)
        const [playthroughData, chaptersData, catalogData] = await Promise.all([
          getPlaythrough(playthroughId, opcoes),
          listPlaythroughChapters(playthroughId, opcoes),
          listChapters({}, opcoes)
        ])
        setPlaythrough(playthroughData)
        setChapters(chaptersData)
        setCatalog(catalogData)
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [playthroughId])

  const available = catalog.filter((c) => !chapters.some((assoc) => assoc.id === c.id))
  const selected = chapters.find((c) => c.id === selectedId) ?? null

  async function handleAdd(e) {
    e.preventDefault()
    if (!chapterToAdd) {
      setActionError('Escolha um capítulo para adicionar.')
      return
    }
    try {
      setActionError(null)
      const association = await addPlaythroughChapter(playthroughId, Number(chapterToAdd))
      const chapter = catalog.find((c) => c.id === association.chapter_id)
      setChapters((current) => sortChapters([...current, { ...chapter, playthrough_chapter_id: association.id }]))
      setChapterToAdd('')
    } catch (err) {
      setActionError(err.message)
    }
  }

  async function handleRemove(chapter) {
    if (!window.confirm(`Remover "${chapter.name}" (${chapter.side}) desta playthrough?`)) return
    try {
      setActionError(null)
      await removePlaythroughChapter(playthroughId, chapter.id)
      setChapters((current) => current.filter((c) => c.id !== chapter.id))
      if (selectedId === chapter.id) setSelectedId(null)
    } catch (err) {
      setActionError(err.message)
    }
  }

  if (loading || error) {
    return (
      <div className="panel">
        <button onClick={onBack}>← Voltar</button>
        <StatusMessage loading={loading} error={error} />
      </div>
    )
  }

  return (
    <>
      <div className="panel">
        <div className="section-title">
          <div>
            <h2>{playthrough.name}</h2>
            <p className="status">{playthrough.description || 'Sem descrição.'}</p>
          </div>
          <button onClick={onBack}>← Voltar</button>
        </div>

        <form className="toolbar" onSubmit={handleAdd}>
          <div className="field">
            <label htmlFor="chapter-to-add">Adicionar capítulo</label>
            <select id="chapter-to-add" value={chapterToAdd} onChange={(e) => setChapterToAdd(e.target.value)}>
              <option value="">Selecione…</option>
              {sortChapters(available).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.number}{c.side} — {c.name} ({c.origin})
                </option>
              ))}
            </select>
          </div>
          <div className="actions">
            <button type="submit" className="primary">Adicionar</button>
          </div>
        </form>
        {actionError && <p className="form-error" role="alert">{actionError}</p>}

        <h3>Capítulos da playthrough</h3>
        <StatusMessage empty={chapters.length === 0} emptyText="Nenhum capítulo associado a esta playthrough." />
        <ul className="cards">
          {chapters.map((chapter) => {
            return (
              <li key={chapter.id} className={`card ${selectedId === chapter.id ? 'selected' : ''}`}>
                <div>
                  <span className={`side side-${chapter.side}`}>{chapter.side}</span>{' '}
                  <strong>Capítulo {chapter.number}</strong>
                </div>
                <h3>{chapter.name}</h3>
                <p>{chapter.origin}</p>
                <div className="actions">
                  <button className="primary" onClick={() => setSelectedId(chapter.id)}>Sessões</button>
                  <button className="danger" onClick={() => handleRemove(chapter)}>Remover</button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {selected && (
        <ChapterSessions
          key={selected.playthrough_chapter_id}
          chapter={selected}
        />
      )}
    </>
  )
}
