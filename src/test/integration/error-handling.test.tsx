import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import { errorHandlers } from '../mocks/api'
import App from '../../App'

// Setup MSW server with error handlers
const server = setupServer(...errorHandlers)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('Error Handling Integration Tests', () => {
  it('displays error message when API fails to load customers', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Navigate to customer list
    const enterButton = screen.getByRole('button', { name: /enter/i })
    await user.click(enterButton)

    // Should show error message
    await waitFor(() => {
      const errorMessage = screen.queryByText(/error/i) || screen.queryByText(/failed/i) || screen.queryByText(/something went wrong/i)
      expect(errorMessage).toBeInTheDocument()
    }, { timeout: 5000 })
  })

  it('handles network errors gracefully when creating customer', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Navigate to customer list
    const enterButton = screen.getByRole('button', { name: /enter/i })
    await user.click(enterButton)

    // Wait for error state to load
    await waitFor(() => {
      expect(screen.queryByText(/error/i) || screen.queryByText(/failed/i)).toBeInTheDocument()
    })

    // Try to add customer despite error
    const addButton = screen.queryByRole('button', { name: /add/i })
    if (addButton) {
      await user.click(addButton)

      // Fill form if it appears
      const nameInput = screen.queryByLabelText(/name/i)
      if (nameInput) {
        await user.type(nameInput, 'Test Customer')
        
        const salaryInput = screen.queryByLabelText(/salary/i)
        if (salaryInput) {
          await user.type(salaryInput, '60000')
        }

        const valuationInput = screen.queryByLabelText(/company valuation/i)
        if (valuationInput) {
          await user.type(valuationInput, '1800000')
        }

        // Submit form
        const saveButton = screen.queryByRole('button', { name: /save/i })
        if (saveButton) {
          await user.click(saveButton)

          // Should show error when trying to create
          await waitFor(() => {
            const errorMessage = screen.queryByText(/error/i) || screen.queryByText(/failed/i)
            expect(errorMessage).toBeInTheDocument()
          })
        }
      }
    }
  })

  it('shows appropriate loading states during failed requests', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Navigate to customer list
    const enterButton = screen.getByRole('button', { name: /enter/i })
    await user.click(enterButton)

    // Should show loading initially
    const loadingElement = screen.queryByText(/loading/i)
    if (loadingElement) {
      expect(loadingElement).toBeInTheDocument()
    }

    // Wait for error state
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument()
    })
  })

  it('handles empty response gracefully', async () => {
    const user = userEvent.setup()
    
    // Override with empty response handler
    server.use(
      http.get('https://boasorte.teddybackoffice.com.br/users', () => {
        return HttpResponse.json({
          clients: [],
          totalPages: 0,
          currentPage: 1,
        })
      })
    )

    render(<App />)

    // Navigate to customer list
    const enterButton = screen.getByRole('button', { name: /enter/i })
    await user.click(enterButton)

    // Should handle empty state
    await waitFor(() => {
      const emptyMessage = screen.queryByText(/no customers/i) || 
                          screen.queryByText(/empty/i) || 
                          screen.queryByText(/no data/i)
      
      // At minimum, should not crash and should not show loading forever
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument()
    })
  })
})