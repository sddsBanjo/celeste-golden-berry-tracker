export const EMPTY_CHAPTER = { identifier: '', name: '', origin: '', number: '', side: '' }

// Valida os campos do formulário de chapter. Devolve { campo: mensagem }; vazio = válido.
export function validateChapter(values) {
  const errors = {}
  const identifier = String(values.identifier ?? '').trim()
  const number = String(values.number ?? '').trim()

  if (!identifier) {
    errors.identifier = 'Informe o identificador.'
  } else if (!/^[A-Za-z0-9]+$/.test(identifier)) {
    errors.identifier = 'O identificador deve ter apenas letras e números, sem espaços.'
  }
  if (!String(values.name ?? '').trim()) errors.name = 'Informe o nome.'
  if (!String(values.origin ?? '').trim()) errors.origin = 'Informe a origem.'
  if (!number) {
    errors.number = 'Informe o número.'
  } else if (!Number.isInteger(Number(number)) || Number(number) < 0) {
    errors.number = 'O número deve ser um inteiro maior ou igual a 0.'
  }
  if (!String(values.side ?? '').trim()) errors.side = 'Informe o lado.'

  return errors
}

// Converte os valores do formulário no body esperado pela API
export function toChapterPayload(values) {
  return {
    identifier: values.identifier.trim(),
    name: values.name.trim(),
    origin: values.origin.trim(),
    number: Number(values.number),
    side: values.side.trim().toUpperCase()
  }
}

function normalize(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

// Filtra a lista no cliente pelo nome, identificador ou origem (sem nova requisição)
export function filterChapters(chapters, term) {
  const search = normalize(term)
  if (!search) return chapters
  return chapters.filter((chapter) =>
    [chapter.name, chapter.identifier, chapter.origin].some((field) => normalize(field).includes(search))
  )
}
