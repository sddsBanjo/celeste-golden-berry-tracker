export const EMPTY_SESSION = { played_at: '', hours: '', minutes: '', seconds: '', deaths: '', completed: false }

function toNumber(value) {
  const text = String(value ?? '').trim()
  return text === '' ? 0 : Number(text)
}

// Converte horas, minutos e segundos em um total de segundos
export function toSeconds(hours, minutes, seconds) {
  return toNumber(hours) * 3600 + toNumber(minutes) * 60 + toNumber(seconds)
}

// Formata segundos como "1h 05m 09s". Lança erro para valores inválidos.
export function formatDuration(totalSeconds) {
  if (!Number.isInteger(totalSeconds) || totalSeconds < 0) {
    throw new Error('Duração inválida')
  }
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (n) => String(n).padStart(2, '0')

  if (hours > 0) return `${hours}h ${pad(minutes)}m ${pad(seconds)}s`
  if (minutes > 0) return `${minutes}m ${pad(seconds)}s`
  return `${seconds}s`
}

// Valida o formulário de sessão. Devolve { campo: mensagem }; vazio = válido.
export function validateSession(values, now = Date.now()) {
  const errors = {}
  const playedAt = new Date(values.played_at)

  if (!values.played_at) {
    errors.played_at = 'Informe a data e a hora da sessão.'
  } else if (Number.isNaN(playedAt.getTime())) {
    errors.played_at = 'Data inválida.'
  } else if (playedAt.getTime() > now) {
    errors.played_at = 'A data da sessão não pode estar no futuro.'
  }

  const parts = [values.hours, values.minutes, values.seconds].map(toNumber)
  if (parts.some((n) => !Number.isInteger(n) || n < 0)) {
    errors.duration = 'A duração deve usar números inteiros positivos.'
  } else if (toSeconds(...parts) <= 0) {
    errors.duration = 'A duração deve ser maior que zero.'
  }

  const deaths = String(values.deaths ?? '').trim()
  if (deaths === '') {
    errors.deaths = 'Informe o número de mortes.'
  } else if (!Number.isInteger(Number(deaths)) || Number(deaths) < 0) {
    errors.deaths = 'As mortes devem ser um inteiro maior ou igual a 0.'
  }

  return errors
}

// Converte o formulário no body esperado por POST /api/sessions
export function toSessionPayload(values, playthroughChapterId) {
  return {
    playthrough_chapter_id: playthroughChapterId,
    played_at: new Date(values.played_at).toISOString(),
    duration_seconds: toSeconds(values.hours, values.minutes, values.seconds),
    deaths: Number(values.deaths),
    completed: values.completed
  }
}

