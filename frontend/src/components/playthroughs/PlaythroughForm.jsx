import { useEffect, useState } from 'react'
import { EMPTY_PLAYTHROUGH, validatePlaythrough } from '../../utils/playthroughs'

function toFormValues(playthrough) {
  if (!playthrough) return EMPTY_PLAYTHROUGH
  return { name: playthrough.name, description: playthrough.description ?? '' }
}

export function PlaythroughForm({ editing = null, onSubmit, onCancel }) {
  const [values, setValues] = useState(toFormValues(editing))
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setValues(toFormValues(editing))
    setError(null)
  }, [editing])

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errors = Object.values(validatePlaythrough(values))
    if (errors.length > 0) {
      setError(errors.join(' '))
      return
    }

    try {
      setSaving(true)
      setError(null)
      await onSubmit({ name: values.name.trim(), description: values.description.trim() })
      if (!editing) setValues(EMPTY_PLAYTHROUGH)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{editing ? 'Editar playthrough' : 'Nova playthrough'}</h2>
      <div className="field">
        <label htmlFor="playthrough-name">Nome</label>
        <input id="playthrough-name" name="name" placeholder="Celeste Vanilla - Golden Hunt" value={values.name} onChange={handleChange} />
      </div>
      <div className="field">
        <label htmlFor="playthrough-description">Descrição (opcional)</label>
        <textarea id="playthrough-description" name="description" rows="3" value={values.description} onChange={handleChange} />
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      <div className="actions">
        <button type="submit" className="primary" disabled={saving}>
          {editing ? 'Salvar alterações' : 'Cadastrar'}
        </button>
        {editing && (
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
