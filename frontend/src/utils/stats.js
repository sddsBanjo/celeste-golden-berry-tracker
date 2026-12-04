// Estatísticas derivadas do histórico de sessões (nada é guardado na API)
export function computeStats(sessions) {
  const total = sessions.length
  const deaths = sessions.reduce((sum, s) => sum + s.deaths, 0)
  const seconds = sessions.reduce((sum, s) => sum + s.duration_seconds, 0)
  const goldens = sessions.filter((s) => s.completed).length

  return {
    sessions: total,
    deaths,
    seconds,
    goldens,
    averageDeaths: total > 0 ? Math.round((deaths / total) * 10) / 10 : 0,
    averageSeconds: total > 0 ? Math.round(seconds / total) : 0
  }
}

// A Golden Berry de um capítulo está obtida se alguma sessão foi concluída
export function hasGolden(sessions) {
  return sessions.some((s) => s.completed)
}

// Agrupa sessões pelo id da associação playthrough↔chapter
export function groupByAssociation(sessions) {
  const groups = {}
  for (const session of sessions) {
    const key = session.playthrough_chapter_id
    if (!groups[key]) groups[key] = []
    groups[key].push(session)
  }
  return groups
}
