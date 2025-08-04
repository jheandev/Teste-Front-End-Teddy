import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { WelcomeScreen } from '../WelcomeScreen'

describe('WelcomeScreen', () => {
  it('renders welcome content correctly', () => {
    const mockOnContinue = vi.fn()
    render(<WelcomeScreen onContinue={mockOnContinue} />)

    expect(screen.getByText('Welcome to Teddy')).toBeInTheDocument()
    expect(screen.getByText('Your comprehensive customer management solution')).toBeInTheDocument()
    expect(screen.getByText('Get Started')).toBeInTheDocument()
  })

  it('calls onContinue when Get Started button is clicked', () => {
    const mockOnContinue = vi.fn()
    render(<WelcomeScreen onContinue={mockOnContinue} />)

    fireEvent.click(screen.getByText('Get Started'))
    expect(mockOnContinue).toHaveBeenCalledTimes(1)
  })

  it('displays feature list', () => {
    const mockOnContinue = vi.fn()
    render(<WelcomeScreen onContinue={mockOnContinue} />)

    expect(screen.getByText('Manage customer information')).toBeInTheDocument()
    expect(screen.getByText('Track salary and company valuation')).toBeInTheDocument()
    expect(screen.getByText('Easy CRUD operations')).toBeInTheDocument()
    expect(screen.getByText('Modern and responsive design')).toBeInTheDocument()
  })
})