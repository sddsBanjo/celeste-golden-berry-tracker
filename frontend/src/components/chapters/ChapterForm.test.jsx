import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ChapterForm } from './ChapterForm'

describe('ChapterForm', () => {
  it('mostra mensagem de validação e não envia quando está vazio', () => {
    const onSubmit = vi.fn()
    render(<ChapterForm onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Informe o identificador.')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('envia o payload convertido quando os campos são válidos', () => {
    const onSubmit = vi.fn().mockResolvedValue()
    render(<ChapterForm onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText('Identificador'), { target: { value: 'Celeste1A' } })
    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Forsaken City' } })
    fireEvent.change(screen.getByLabelText('Origem'), { target: { value: 'Celeste' } })
    fireEvent.change(screen.getByLabelText('Número'), { target: { value: '1' } })
    fireEvent.change(screen.getByLabelText('Lado'), { target: { value: 'a' } })
    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))
    expect(onSubmit).toHaveBeenCalledWith({
      identifier: 'Celeste1A', name: 'Forsaken City', origin: 'Celeste', number: 1, side: 'A'
    })
  })

  it('no modo edição mostra o botão Cancelar', () => {
    const onCancel = vi.fn()
    const editing = { id: 1, identifier: 'Celeste1A', name: 'Forsaken City', origin: 'Celeste', number: 1, side: 'A' }
    render(<ChapterForm editing={editing} onSubmit={vi.fn()} onCancel={onCancel} />)
    expect(screen.getByLabelText('Nome')).toHaveValue('Forsaken City')
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(onCancel).toHaveBeenCalled()
  })
})
