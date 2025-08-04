import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Card } from '../Card'
import type { Customer } from '../../store/customerStore'

const mockCustomer: Customer = {
  id: 1,
  name: 'John Doe',
  salary: 50000,
  companyValuation: 1000000,
}

describe('Card Component', () => {
  it('renders customer information correctly', () => {
    render(
      <Card 
        customer={mockCustomer}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('$50,000')).toBeInTheDocument()
    expect(screen.getByText('$1,000,000')).toBeInTheDocument()
  })

  it('displays salary and company valuation labels', () => {
    render(
      <Card 
        customer={mockCustomer}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByText('Salary:')).toBeInTheDocument()
    expect(screen.getByText('Company Valuation:')).toBeInTheDocument()
  })

  it('renders Edit and Delete buttons', () => {
    render(
      <Card 
        customer={mockCustomer}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument()
  })

  it('calls onEdit when Edit button is clicked', () => {
    const handleEdit = vi.fn()
    render(
      <Card 
        customer={mockCustomer}
        onEdit={handleEdit}
        onDelete={vi.fn()}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /edit/i }))
    expect(handleEdit).toHaveBeenCalledWith(mockCustomer)
  })

  it('calls onDelete when Delete button is clicked', () => {
    const handleDelete = vi.fn()
    render(
      <Card 
        customer={mockCustomer}
        onEdit={vi.fn()}
        onDelete={handleDelete}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /delete/i }))
    expect(handleDelete).toHaveBeenCalledWith(mockCustomer.id)
  })

  it('formats currency correctly', () => {
    const customerWithLargeNumbers: Customer = {
      id: 2,
      name: 'Jane Smith',
      salary: 75500,
      companyValuation: 5000000,
    }

    render(
      <Card 
        customer={customerWithLargeNumbers}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByText('$75,500')).toBeInTheDocument()
    expect(screen.getByText('$5,000,000')).toBeInTheDocument()
  })

  it('handles zero values correctly', () => {
    const customerWithZeroValues: Customer = {
      id: 3,
      name: 'Zero Customer',
      salary: 0,
      companyValuation: 0,
    }

    render(
      <Card 
        customer={customerWithZeroValues}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    const zeroValues = screen.getAllByText('$0')
    expect(zeroValues).toHaveLength(2) // salary and company valuation
  })
})