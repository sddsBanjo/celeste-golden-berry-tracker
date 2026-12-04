import { useEffect, useState } from 'react'
import { createPlaythrough, deletePlaythrough, listPlaythroughs, updatePlaythrough } from '../../api'
import { filterPlaythroughs } from '../../utils/playthroughs'
import { SearchBar } from '../SearchBar'
import { StatusMessage } from '../StatusMessage'
import { PlaythroughCard } from './PlaythroughCard'
import { PlaythroughForm } from './PlaythroughForm'

export function PlaythroughsPage({ onOpen }) {
  const [playthroughs, setPlaythroughs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [actionError, setActionError] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        setLoading(true)
        setError(null)
        setPlaythroughs(await listPlaythroughs({ signal: controller.signal }))
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  const visiblePlaythroughs = filterPlaythroughs(playthroughs, search)

  async function handleSubmit(payload) {
    if (editing) {
      const updated = await updatePlaythrough(editing.id, payload)
      setPlaythroughs((current) => current.map((p) => (p.id === updated.id ? updated : p)))
      setEditing(null)
    } else {
      const created = await createPlaythrough(payload)
      setPlaythroughs((current) => [...current, created])
    }
  }

  async function handleDelete(playthrough) {
    if (!window.confirm(`Excluir a playthrough "${playthrough.name}"?`)) return
    try {
      setActionError(null)
      await deletePlaythrough(playthrough.id)
      setPlaythroughs((current) => current.filter((p) => p.id !== playthrough.id))
      if (editing?.id === playthrough.id) setEditing(null)
    } catch (e) {
      setActionError(e.message)
    }
  }

  return (
    <div className="layout">
      <aside className="panel">
        <PlaythroughForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
      </aside>

      <section className="panel">
        <h2>Playthroughs</h2>
        <SearchBar value={search} onChange={setSearch} label="Buscar" placeholder="Nome ou descrição" />
        {actionError && <p className="form-error" role="alert">{actionError}</p>}
        <StatusMessage
          loading={loading}
          error={error}
          empty={visiblePlaythroughs.length === 0}
          emptyText={playthroughs.length === 0 ? 'Nenhuma playthrough cadastrada.' : 'Nenhuma playthrough corresponde à busca.'}
        />
        {!loading && !error && (
          <ul className="cards">
            {visiblePlaythroughs.map((playthrough) => (
              <PlaythroughCard
                key={playthrough.id}
                playthrough={playthrough}
                onOpen={onOpen}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
