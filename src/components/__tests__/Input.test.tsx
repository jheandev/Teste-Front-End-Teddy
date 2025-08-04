import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { Input } from '../Input'

describe('Input Component', () => {
  it('renders with correct value', () => {
    render(<Input value="test value" onChange={vi.fn()} />)
    const input = screen.getByDisplayValue('test value')
    expect(input).toBeInTheDocument()
  })

  it('calls onChange when user types', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Input value="" onChange={handleChange} />)
    
    const input = screen.getByRole('textbox')
    await user.type(input, 'test')
    
    expect(handleChange).toHaveBeenCalledWith('t')
    expect(handleChange).toHaveBeenCalledWith('e')
    expect(handleChange).toHaveBeenCalledWith('s')
    expect(handleChange).toHaveBeenCalledWith('t')
  })

  it('renders label when provided', () => {
    render(<Input label="Username" value="" onChange={vi.fn()} />)
    expect(screen.getByLabelText('Username')).toBeInTheDocument()
  })

  it('shows required asterisk when required', () => {
    render(<Input label="Username" value="" onChange={vi.fn()} required />)
    expect(screen.getByText('*')).toBeInTheDocument()
  })

  it('displays placeholder text', () => {
    render(<Input placeholder="Enter your name" value="" onChange={vi.fn()} />)
    const input = screen.getByPlaceholderText('Enter your name')
    expect(input).toBeInTheDocument()
  })

  it('shows error message when error prop is provided', () => {
    render(<Input value="" onChange={vi.fn()} error="This field is required" />)
    expect(screen.getByText('This field is required')).toBeInTheDocument()
  })

  it('applies error styling when error is present', () => {
    render(<Input value="" onChange={vi.fn()} error="Error message" />)
    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('border-red-500')
  })

  it('handles different input types', () => {
    render(<Input type="email" value="" onChange={vi.fn()} />)
    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('type', 'email')
  })

  it('handles number input type', () => {
    render(<Input type="number" value={42} onChange={vi.fn()} />)
    const input = screen.getByDisplayValue('42')
    expect(input).toHaveAttribute('type', 'number')
  })

  it('is required when required prop is true', () => {
    render(<Input value="" onChange={vi.fn()} required />)
    const input = screen.getByRole('textbox')
    expect(input).toBeRequired()
  })

  it('applies custom className', () => {
    render(<Input value="" onChange={vi.fn()} className="custom-input" />)
    const container = screen.getByRole('textbox').closest('div')
    expect(container).toHaveClass('custom-input')
  })
})