import { describe, it, expect } from 'vitest'
import { formatDuration, toSeconds, toSessionPayload, validateSession } from './sessions'

describe('toSeconds', () => {
  it('soma horas, minutos e segundos', () => {
    expect(toSeconds('1', '30', '5')).toBe(5405)
  })

  it('trata campos vazios como zero', () => {
    expect(toSeconds('', '2', '')).toBe(120)
  })
})

describe('formatDuration', () => {
  it('formata durações com horas, minutos e segundos', () => {
    expect(formatDuration(3725)).toBe('1h 02m 05s')
    expect(formatDuration(65)).toBe('1m 05s')
    expect(formatDuration(9)).toBe('9s')
  })

  it('lança erro para duração negativa ou não inteira', () => {
    expect(() => formatDuration(-1)).toThrow('Duração inválida')
    expect(() => formatDuration(1.5)).toThrow('Duração inválida')
  })
})

describe('validateSession', () => {
  const now = new Date('2026-12-03T18:00:00').getTime()

  it('aceita uma sessão válida', () => {
    const values = { played_at: '2026-12-03T15:00', hours: '0', minutes: '30', seconds: '', deaths: '12', completed: false }
    expect(validateSession(values, now)).toEqual({})
  })

  it('recusa data no futuro, duração zero e mortes vazias', () => {
    const values = { played_at: '2026-12-04T10:00', hours: '', minutes: '', seconds: '', deaths: '', completed: false }
    const errors = validateSession(values, now)
    expect(Object.keys(errors)).toEqual(['played_at', 'duration', 'deaths'])
  })
})

describe('toSessionPayload', () => {
  it('monta o body esperado pela API', () => {
    const values = { played_at: '2026-12-03T15:00', hours: '1', minutes: '0', seconds: '0', deaths: '3', completed: true }
    const payload = toSessionPayload(values, 7)
    expect(payload).toMatchObject({ playthrough_chapter_id: 7, duration_seconds: 3600, deaths: 3, completed: true })
    expect(payload.played_at).toBe(new Date('2026-12-03T15:00').toISOString())
  })
})
