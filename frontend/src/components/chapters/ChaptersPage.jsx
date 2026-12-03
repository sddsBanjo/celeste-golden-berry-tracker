import { useEffect, useState } from 'react'
import { createChapter, listChapters } from '../../api'
import { StatusMessage } from '../StatusMessage'
import { ChapterCard } from './ChapterCard'
import { ChapterForm } from './ChapterForm'

export function ChaptersPage() {
  const [chapters, setChapters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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

  async function handleCreate(payload) {
    const created = await createChapter(payload)
    // Atualiza a lista pelo estado, sem refazer o GET
    setChapters((current) => [...current, created])
  }

  return (
    <div className="layout">
      <aside className="panel">
        <ChapterForm onSubmit={handleCreate} />
      </aside>

      <section className="panel">
        <h2>Capítulos</h2>
        <StatusMessage
          loading={loading}
          error={error}
          empty={chapters.length === 0}
          emptyText="Nenhum capítulo cadastrado."
        />
        {!loading && !error && (
          <ul className="cards">
            {chapters.map((chapter) => (
              <ChapterCard key={chapter.id} chapter={chapter} />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
