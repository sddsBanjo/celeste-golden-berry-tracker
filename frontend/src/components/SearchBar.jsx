export function SearchBar({ value, onChange, label = 'Buscar', placeholder }) {
  return (
    <div className="field search">
      <label htmlFor="search">{label}</label>
      <input
        id="search"
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
