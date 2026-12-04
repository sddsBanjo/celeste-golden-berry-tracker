import { useState } from 'react'
import { getSession } from '../../api'
import { formatDateTime } from '../../utils/dates'
import { formatDuration } from '../../utils/sessions'

export function SessionList({ sessions, onDelete }) {
  const [details, setDetails] = useState(null)
  const [error, setError] = useState(null)

  async function handleDetails(session) {
    if (details?.id === session.id) {
      setDetails(null)
      return
    }
    try {
      setError(null)
      // Busca a sessão completa pelo id (GET /api/sessions/:id)
      setDetails(await getSession(session.id))
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <>
      {error && <p className="form-error" role="alert">{error}</p>}
      {details && (
        <p className="status">
          Sessão #{details.id} — registrada em {formatDateTime(details.created_at)}, associação #{details.playthrough_chapter_id}.
        </p>
      )}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Duração</th>
              <th>Mortes</th>
              <th>Golden</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id}>
                <td>{formatDateTime(session.played_at)}</td>
                <td>{formatDuration(session.duration_seconds)}</td>
                <td>{session.deaths}</td>
                <td>{session.completed ? <span className="berry obtained">🍓 Obtida</span> : '—'}</td>
                <td>
                  <div className="actions">
                    <button onClick={() => handleDetails(session)}>Detalhes</button>
                    <button className="danger" onClick={() => onDelete(session)}>Excluir</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
