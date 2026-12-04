import { formatDateTime } from '../../utils/dates'

export function PlaythroughCard({ playthrough, onOpen, onEdit, onDelete }) {
  return (
    <li className="card">
      <h3>{playthrough.name}</h3>
      <p>{playthrough.description || 'Sem descrição.'}</p>
      <p>Criada em {formatDateTime(playthrough.created_at)}</p>
      <div className="actions">
        {onOpen && <button className="primary" onClick={() => onOpen(playthrough)}>Abrir</button>}
        <button onClick={() => onEdit(playthrough)}>Editar</button>
        <button className="danger" onClick={() => onDelete(playthrough)}>Excluir</button>
      </div>
    </li>
  )
}
