import { computeStats } from '../../utils/stats'
import { formatDuration } from '../../utils/sessions'

export function StatsPanel({ sessions }) {
  const stats = computeStats(sessions)

  return (
    <dl className="stats">
      <div className="stat">
        <dt>Sessões</dt>
        <dd>{stats.sessions}</dd>
      </div>
      <div className="stat">
        <dt>Mortes</dt>
        <dd>{stats.deaths}</dd>
      </div>
      <div className="stat">
        <dt>Tempo jogado</dt>
        <dd>{formatDuration(stats.seconds)}</dd>
      </div>
      <div className="stat gold">
        <dt>Goldens obtidas</dt>
        <dd>{stats.goldens}</dd>
      </div>
      <div className="stat">
        <dt>Mortes por sessão</dt>
        <dd>{stats.averageDeaths}</dd>
      </div>
      <div className="stat">
        <dt>Duração média</dt>
        <dd>{formatDuration(stats.averageSeconds)}</dd>
      </div>
    </dl>
  )
}
