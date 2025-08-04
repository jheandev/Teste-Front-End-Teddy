import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { CustomerCard } from '../CustomerCard'
import type { Customer } from '../../store/customerStore'

const mockCustomer: Customer = {
  id: 1,
  name: 'John Doe',
  salary: 50000,
  companyValuation: 1000000,
}

describe('CustomerCard', () => {
  const mockOnEdit = vi.fn()
  const mockOnDelete = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders customer information correctly', () => {
    render(
      <CustomerCard
        customer={mockCustomer}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('$50,000')).toBeInTheDocument()
    expect(screen.getByText('$1,000,000')).toBeInTheDocument()
  })

  it('calls onEdit when edit button is clicked', () => {
    render(
      <CustomerCard
        customer={mockCustomer}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    fireEvent.click(screen.getByText('Edit'))
    expect(mockOnEdit).toHaveBeenCalledWith(mockCustomer)
  })

  it('calls onDelete when delete button is clicked', () => {
    render(
      <CustomerCard
        customer={mockCustomer}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    fireEvent.click(screen.getByText('Delete'))
    expect(mockOnDelete).toHaveBeenCalledWith(mockCustomer.id)
  })
})