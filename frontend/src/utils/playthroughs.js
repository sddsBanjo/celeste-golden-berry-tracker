export const EMPTY_PLAYTHROUGH = { name: '', description: '' }

// Valida o formulário de playthrough. Devolve { campo: mensagem }; vazio = válido.
export function validatePlaythrough(values) {
  const errors = {}
  if (!String(values.name ?? '').trim()) errors.name = 'Informe o nome da playthrough.'
  return errors
}

// Filtra playthroughs no cliente pelo nome ou descrição
export function filterPlaythroughs(playthroughs, term) {
  const search = String(term ?? '').trim().toLowerCase()
  if (!search) return playthroughs
  return playthroughs.filter((p) =>
    `${p.name} ${p.description ?? ''}`.toLowerCase().includes(search)
  )
}
