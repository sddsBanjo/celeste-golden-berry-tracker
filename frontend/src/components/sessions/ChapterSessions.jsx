import { useEffect, useState } from 'react'
import { createSession, deleteSession, listSessions } from '../../api'
import { StatusMessage } from '../StatusMessage'
import { SessionForm } from './SessionForm'
import { SessionList } from './SessionList'
import { StatsPanel } from './StatsPanel'

// Sessões de um capítulo dentro de uma playthrough (filtradas pela associação)
export function ChapterSessions({ chapter, onCreated, onDeleted }) {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionError, setActionError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        setLoading(true)
        setError(null)
        const data = await listSessions(
          { playthrough_chapter_id: chapter.playthrough_chapter_id },
          { signal: controller.signal }
        )
        setSessions(data)
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [chapter.playthrough_chapter_id])

  async function handleCreate(payload) {
    const created = await createSession(payload)
    setSessions((current) => [...current, created])
    onCreated?.(created)
  }

  async function handleDelete(session) {
    if (!window.confirm('Excluir este registro de sessão?')) return
    try {
      setActionError(null)
      await deleteSession(session.id)
      setSessions((current) => current.filter((s) => s.id !== session.id))
      onDeleted?.(session)
    } catch (e) {
      setActionError(e.message)
    }
  }

  return (
    <section className="section">
      <h2>
        Sessões — <span className={`side side-${chapter.side}`}>{chapter.side}</span> {chapter.name}
      </h2>
      <div className="layout">
        <div className="panel">
          <SessionForm playthroughChapterId={chapter.playthrough_chapter_id} onSubmit={handleCreate} />
        </div>
        <div className="panel">
          <StatsPanel sessions={sessions} />
          {actionError && <p className="form-error" role="alert">{actionError}</p>}
          <StatusMessage
            loading={loading}
            error={error}
            empty={sessions.length === 0}
            emptyText="Nenhuma sessão registrada neste capítulo."
          />
          {!loading && !error && sessions.length > 0 && (
            <SessionList sessions={sessions} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </section>
  )
}
