import { useEffect, useState } from 'react'
import { EMPTY_CHAPTER, toChapterPayload, validateChapter } from '../../utils/chapters'

function toFormValues(chapter) {
  if (!chapter) return EMPTY_CHAPTER
  return { ...chapter, number: String(chapter.number) }
}

// Mesmo formulário para cadastrar e editar: o modo depende de `editing`
export function ChapterForm({ editing = null, onSubmit, onCancel }) {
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
    // Validação no cliente: não chama a API com campos inválidos
    const errors = Object.values(validateChapter(values))
    if (errors.length > 0) {
      setError(errors.join(' '))
      return
    }

    try {
      setSaving(true)
      setError(null)
      await onSubmit(toChapterPayload(values))
      if (!editing) setValues(EMPTY_CHAPTER)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{editing ? 'Editar capítulo' : 'Novo capítulo'}</h2>
      <div className="field">
        <label htmlFor="chapter-identifier">Identificador</label>
        <input id="chapter-identifier" name="identifier" placeholder="Celeste1A" value={values.identifier} onChange={handleChange} />
      </div>
      <div className="field">
        <label htmlFor="chapter-name">Nome</label>
        <input id="chapter-name" name="name" placeholder="Forsaken City" value={values.name} onChange={handleChange} />
      </div>
      <div className="field">
        <label htmlFor="chapter-origin">Origem</label>
        <input id="chapter-origin" name="origin" placeholder="Celeste" value={values.origin} onChange={handleChange} />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="chapter-number">Número</label>
          <input id="chapter-number" name="number" type="number" min="0" value={values.number} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="chapter-side">Lado</label>
          <input id="chapter-side" name="side" placeholder="A" value={values.side} onChange={handleChange} />
        </div>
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
