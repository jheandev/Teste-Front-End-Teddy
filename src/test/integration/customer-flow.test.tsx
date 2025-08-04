import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import App from '../../App'

// Mock API server
const server = setupServer(
  http.get('https://boasorte.teddybackoffice.com.br/users', () => {
    return HttpResponse.json({
      clients: [
        { id: 1, name: 'John Doe', salary: 50000, companyValuation: 1000000 }
      ],
      totalPages: 1,
      currentPage: 1
    })
  }),
  
  http.post('https://boasorte.teddybackoffice.com.br/users', () => {
    return HttpResponse.json({ id: 2, name: 'New Customer', salary: 60000, companyValuation: 1500000 })
  })
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('Customer Management Integration', () => {
  test('complete customer management flow', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    // Welcome screen
    expect(screen.getByText('Welcome')).toBeInTheDocument()
    
    // Fill name first
    const nameInput = screen.getByPlaceholderText('Enter your name')
    await user.type(nameInput, 'Test User')
    
    await user.click(screen.getByRole('button', { name: 'Enter Application' }))
    
    // Wait for customer list to load
    await waitFor(() => {
      expect(screen.getByText('Customer Management')).toBeInTheDocument()
    })
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    
    // Add new customer
    await user.click(screen.getByRole('button', { name: 'Add New Customer' }))
    
    const modal = screen.getByRole('dialog')
    expect(modal).toBeInTheDocument()
    
    // Fill form
    await user.type(within(modal).getByLabelText('Name'), 'New Customer')
    await user.type(within(modal).getByLabelText('Salary'), '60000')
    await user.type(within(modal).getByLabelText('Company Valuation'), '1500000')
    
    await user.click(within(modal).getByRole('button', { name: 'Create' }))
    
    // Verify new customer appears
    await waitFor(() => {
      expect(screen.getByText('New Customer')).toBeInTheDocument()
    })
  })

  test('handles API errors gracefully', async () => {
    // Override default handler with error
    server.use(
      http.get('https://boasorte.teddybackoffice.com.br/users', () => {
        return HttpResponse.json({ error: 'Server Error' }, { status: 500 })
      })
    )
    
    const user = userEvent.setup()
    render(<App />)
    
    // Fill name first
    const nameInput = screen.getByPlaceholderText('Enter your name')
    await user.type(nameInput, 'Test User')
    
    await user.click(screen.getByRole('button', { name: 'Enter Application' }))
    
    await waitFor(() => {
      expect(screen.getByText('Failed to fetch customers')).toBeInTheDocument()
    })
  })
})