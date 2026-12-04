import { useState } from 'react'
import { toDateTimeLocal } from '../../utils/dates'
import { EMPTY_SESSION, toSessionPayload, validateSession } from '../../utils/sessions'

function emptyValues() {
  return { ...EMPTY_SESSION, played_at: toDateTimeLocal() }
}

export function SessionForm({ playthroughChapterId, onSubmit }) {
  const [values, setValues] = useState(emptyValues)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  function handleChange(e) {
    const { name, type, checked, value } = e.target
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errors = Object.values(validateSession(values))
    if (errors.length > 0) {
      setError(errors.join(' '))
      return
    }

    try {
      setSaving(true)
      setError(null)
      await onSubmit(toSessionPayload(values, playthroughChapterId))
      setValues(emptyValues())
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h3>Registrar sessão</h3>
      <div className="field">
        <label htmlFor="session-played-at">Início da sessão</label>
        <input id="session-played-at" name="played_at" type="datetime-local" value={values.played_at} onChange={handleChange} />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="session-hours">Horas</label>
          <input id="session-hours" name="hours" type="number" min="0" value={values.hours} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="session-minutes">Minutos</label>
          <input id="session-minutes" name="minutes" type="number" min="0" value={values.minutes} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="session-seconds">Segundos</label>
          <input id="session-seconds" name="seconds" type="number" min="0" value={values.seconds} onChange={handleChange} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="session-deaths">Mortes</label>
        <input id="session-deaths" name="deaths" type="number" min="0" value={values.deaths} onChange={handleChange} />
      </div>
      <label className="checkbox" htmlFor="session-completed">
        <input id="session-completed" name="completed" type="checkbox" checked={values.completed} onChange={handleChange} />
        Golden Berry obtida nesta sessão
      </label>

      {error && <p className="form-error" role="alert">{error}</p>}

      <div className="actions">
        <button type="submit" className="primary" disabled={saving}>Registrar</button>
      </div>
    </form>
  )
}
