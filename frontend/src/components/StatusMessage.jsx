// Mostra os estados carregando / erro / vazio de uma lista
export function StatusMessage({ loading, error, empty, emptyText = 'Nenhum item encontrado.' }) {
  if (loading) return <p className="status">Carregando…</p>
  if (error) return <p className="status error" role="alert">{error}</p>
  if (empty) return <p className="status">{emptyText}</p>
  return null
}
