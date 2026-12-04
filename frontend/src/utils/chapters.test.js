import { describe, it, expect } from 'vitest'
import { filterChapters, toChapterPayload, validateChapter } from './chapters'

const chapters = [
  { id: 1, identifier: 'Celeste1A', name: 'Forsaken City', origin: 'Celeste', number: 1, side: 'A' },
  { id: 2, identifier: 'Celeste2B', name: 'Old Site', origin: 'Celeste', number: 2, side: 'B' },
  { id: 3, identifier: 'SJBeginner1', name: 'Pátio Inicial', origin: 'Strawberry Jam', number: 1, side: 'A' }
]

describe('validateChapter', () => {
  it('não devolve erros para um chapter válido', () => {
    const values = { identifier: 'Celeste1A', name: 'Forsaken City', origin: 'Celeste', number: '1', side: 'A' }
    expect(validateChapter(values)).toEqual({})
  })

  it('aponta todos os campos obrigatórios vazios', () => {
    const errors = validateChapter({ identifier: '', name: ' ', origin: '', number: '', side: '' })
    expect(Object.keys(errors)).toEqual(['identifier', 'name', 'origin', 'number', 'side'])
  })

  it('recusa identificador com espaços e número negativo', () => {
    const errors = validateChapter({ identifier: 'Celeste 1A', name: 'X', origin: 'Y', number: '-1', side: 'A' })
    expect(errors.identifier).toMatch(/apenas letras e números/)
    expect(errors.number).toMatch(/maior ou igual a 0/)
  })
})

describe('toChapterPayload', () => {
  it('converte o número e padroniza o lado', () => {
    const payload = toChapterPayload({ identifier: ' Celeste1A ', name: 'Forsaken City', origin: 'Celeste', number: '1', side: 'a' })
    expect(payload).toEqual({ identifier: 'Celeste1A', name: 'Forsaken City', origin: 'Celeste', number: 1, side: 'A' })
  })
})

describe('filterChapters', () => {
  it('devolve a lista inteira quando a busca está vazia', () => {
    expect(filterChapters(chapters, '  ')).toHaveLength(3)
  })

  it('filtra pelo nome sem diferenciar maiúsculas', () => {
    expect(filterChapters(chapters, 'old').map((c) => c.id)).toEqual([2])
  })

  it('filtra pela origem e ignora acentos', () => {
    expect(filterChapters(chapters, 'patio').map((c) => c.id)).toEqual([3])
    expect(filterChapters(chapters, 'strawberry')).toHaveLength(1)
  })
})
