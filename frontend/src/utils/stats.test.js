import { describe, it, expect } from 'vitest'
import { computeStats, groupByAssociation, hasGolden } from './stats'

const sessions = [
  { id: 1, playthrough_chapter_id: 1, duration_seconds: 600, deaths: 10, completed: false },
  { id: 2, playthrough_chapter_id: 1, duration_seconds: 900, deaths: 5, completed: true },
  { id: 3, playthrough_chapter_id: 2, duration_seconds: 300, deaths: 0, completed: false }
]

describe('computeStats', () => {
  it('soma e calcula médias do histórico', () => {
    expect(computeStats(sessions)).toEqual({
      sessions: 3,
      deaths: 15,
      seconds: 1800,
      goldens: 1,
      averageDeaths: 5,
      averageSeconds: 600
    })
  })

  it('devolve zeros para uma lista vazia', () => {
    expect(computeStats([])).toMatchObject({ sessions: 0, averageDeaths: 0, averageSeconds: 0 })
  })
})

describe('hasGolden e groupByAssociation', () => {
  it('agrupa por associação e detecta a Golden obtida', () => {
    const groups = groupByAssociation(sessions)
    expect(groups[1]).toHaveLength(2)
    expect(hasGolden(groups[1])).toBe(true)
    expect(hasGolden(groups[2])).toBe(false)
  })
})
