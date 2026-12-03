export function ChapterCard({ chapter, onEdit, onDelete }) {
  return (
    <li className="card">
      <div>
        <span className={`side side-${chapter.side}`}>{chapter.side}</span>{' '}
        <strong>Capítulo {chapter.number}</strong>
      </div>
      <h3>{chapter.name}</h3>
      <p>{chapter.origin}</p>
      <p>
        <code>{chapter.identifier}</code>
      </p>
      {(onEdit || onDelete) && (
        <div className="actions">
          {onEdit && <button onClick={() => onEdit(chapter)}>Editar</button>}
          {onDelete && (
            <button className="danger" onClick={() => onDelete(chapter)}>
              Excluir
            </button>
          )}
        </div>
      )}
    </li>
  )
}
