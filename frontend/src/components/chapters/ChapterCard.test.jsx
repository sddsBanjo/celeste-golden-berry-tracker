import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ChapterCard } from './ChapterCard'

const chapter = { id: 1, identifier: 'Celeste1A', name: 'Forsaken City', origin: 'Celeste', number: 1, side: 'A' }

describe('ChapterCard', () => {
  it('renderiza os campos do chapter', () => {
    render(<ChapterCard chapter={chapter} />)
    expect(screen.getByText('Forsaken City')).toBeInTheDocument()
    expect(screen.getByText('Celeste')).toBeInTheDocument()
    expect(screen.getByText('Celeste1A')).toBeInTheDocument()
    expect(screen.getByText('Capítulo 1')).toBeInTheDocument()
  })

  it('chama onEdit com o chapter ao clicar em Editar', () => {
    const onEdit = vi.fn()
    render(<ChapterCard chapter={chapter} onEdit={onEdit} onDelete={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Editar' }))
    expect(onEdit).toHaveBeenCalledWith(chapter)
  })
})
