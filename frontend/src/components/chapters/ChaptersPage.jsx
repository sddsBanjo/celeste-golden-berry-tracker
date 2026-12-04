import { useEffect, useState } from 'react'
import { createChapter, deleteChapter, getChapter, listChapters, updateChapter } from '../../api'
import { StatusMessage } from '../StatusMessage'
import { ChapterCard } from './ChapterCard'
import { ChapterForm } from './ChapterForm'

export function ChaptersPage() {
  const [chapters, setChapters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [actionError, setActionError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        setLoading(true)
        setError(null)
        const data = await listChapters({ signal: controller.signal })
        setChapters(data)
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  async function handleSubmit(payload) {
    if (editing) {
      const updated = await updateChapter(editing.id, payload)
      setChapters((current) => current.map((c) => (c.id === updated.id ? updated : c)))
      setEditing(null)
    } else {
      const created = await createChapter(payload)
      // Atualiza a lista pelo estado, sem refazer o GET
      setChapters((current) => [...current, created])
    }
  }

  async function handleEdit(chapter) {
    try {
      setActionError(null)
      // Busca a versão mais recente do chapter antes de preencher o formulário
      setEditing(await getChapter(chapter.id))
    } catch (e) {
      setActionError(e.message)
    }
  }

  async function handleDelete(chapter) {
    if (!window.confirm(`Excluir o capítulo "${chapter.name}" (${chapter.side})?`)) return
    try {
      setActionError(null)
      await deleteChapter(chapter.id)
      setChapters((current) => current.filter((c) => c.id !== chapter.id))
      if (editing?.id === chapter.id) setEditing(null)
    } catch (e) {
      setActionError(e.message)
    }
  }

  return (
    <div className="layout">
      <aside className="panel">
        <ChapterForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
      </aside>

      <section className="panel">
        <h2>Capítulos</h2>
        {actionError && <p className="form-error" role="alert">{actionError}</p>}
        <StatusMessage
          loading={loading}
          error={error}
          empty={chapters.length === 0}
          emptyText="Nenhum capítulo cadastrado."
        />
        {!loading && !error && (
          <ul className="cards">
            {chapters.map((chapter) => (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
