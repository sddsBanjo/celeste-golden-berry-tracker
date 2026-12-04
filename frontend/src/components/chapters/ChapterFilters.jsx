import { useState } from 'react'

const EMPTY_FILTERS = { origin: '', side: '', number: '' }

// Filtros enviados para a API como query string (?origin=&side=&number=)
export function ChapterFilters({ onApply }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS)

  function handleChange(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onApply(filters)
  }

  function handleClear() {
    setFilters(EMPTY_FILTERS)
    onApply(EMPTY_FILTERS)
  }

  return (
    <form className="toolbar" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="filter-origin">Origem</label>
        <input id="filter-origin" name="origin" placeholder="Celeste" value={filters.origin} onChange={handleChange} />
      </div>
      <div className="field">
        <label htmlFor="filter-side">Lado</label>
        <input id="filter-side" name="side" placeholder="A" value={filters.side} onChange={handleChange} />
      </div>
      <div className="field">
        <label htmlFor="filter-number">Número</label>
        <input id="filter-number" name="number" type="number" min="0" value={filters.number} onChange={handleChange} />
      </div>
      <div className="actions">
        <button type="submit">Filtrar</button>
        <button type="button" onClick={handleClear}>Limpar</button>
      </div>
    </form>
  )
}
