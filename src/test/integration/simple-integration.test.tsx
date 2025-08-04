import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setupServer } from 'msw/node'
import { apiHandlers } from '../mocks/api'
import App from '../../App'

// Setup MSW server
const server = setupServer(...apiHandlers)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('Simple Integration Tests', () => {
  it('renders welcome screen and allows navigation', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Check welcome screen renders
    expect(screen.getByText('Welcome')).toBeInTheDocument()
    expect(screen.getByText('Enter your name to access the customer management system')).toBeInTheDocument()

    // Fill name field
    const nameInput = screen.getByPlaceholderText('Enter your name')
    await user.type(nameInput, 'Test User')

    // Button should become enabled
    const enterButton = screen.getByRole('button', { name: 'Enter Application' })
    await user.click(enterButton)

    // Should navigate to customers page
    await waitFor(() => {
      expect(window.location.pathname).toBe('/customers')
    })
  })

  it('loads customer list page with API data', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Navigate to customers page
    const nameInput = screen.getByPlaceholderText('Enter your name')
    await user.type(nameInput, 'Test User')
    
    const enterButton = screen.getByRole('button', { name: 'Enter Application' })
    await user.click(enterButton)

    // Wait for customers page to load
    await waitFor(() => {
      expect(screen.getByText('Customer Management')).toBeInTheDocument()
    })

    // Check if mock data is displayed
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument()
      expect(screen.getByText('Jane Smith')).toBeInTheDocument()
      expect(screen.getByText('Bob Johnson')).toBeInTheDocument()
    })
  })

  it('shows add customer form when button is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Navigate to customers page
    const nameInput = screen.getByPlaceholderText('Enter your name')
    await user.type(nameInput, 'Test User')
    
    const enterButton = screen.getByRole('button', { name: 'Enter Application' })
    await user.click(enterButton)

    // Wait for page to load
    await waitFor(() => {
      expect(screen.getByText('Customer Management')).toBeInTheDocument()
    })

    // Click add customer button
    const addButton = screen.getByRole('button', { name: 'Add New Customer' })
    await user.click(addButton)

    // Check if form appears
    await waitFor(() => {
      expect(screen.getByText('Add New Customer')).toBeInTheDocument()
      expect(screen.getByLabelText('Name *')).toBeInTheDocument()
      expect(screen.getByLabelText('Salary *')).toBeInTheDocument()
      expect(screen.getByLabelText('Company Valuation *')).toBeInTheDocument()
    })
  })

  it('can fill and submit the add customer form', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Navigate to customers page
    const nameInput = screen.getByPlaceholderText('Enter your name')
    await user.type(nameInput, 'Test User')
    
    const enterButton = screen.getByRole('button', { name: 'Enter Application' })
    await user.click(enterButton)

    // Wait for page to load and click add button
    await waitFor(() => {
      expect(screen.getByText('Customer Management')).toBeInTheDocument()
    })

    const addButton = screen.getByRole('button', { name: 'Add New Customer' })
    await user.click(addButton)

    // Fill the form
    await waitFor(() => {
      expect(screen.getByLabelText('Name *')).toBeInTheDocument()
    })

    await user.type(screen.getByLabelText('Name *'), 'New Customer')
    await user.type(screen.getByLabelText('Salary *'), '75000')
    await user.type(screen.getByLabelText('Company Valuation *'), '2000000')

    // Submit the form
    const createButton = screen.getByRole('button', { name: 'Create' })
    await user.click(createButton)

    // Check that the form submission works (no errors)
    // Note: We can't easily test the actual creation without more complex setup
    // But we can verify the form submission doesn't crash
    await waitFor(() => {
      expect(screen.queryByText('Add New Customer')).not.toBeInTheDocument()
    }, { timeout: 2000 })
  })

  it('shows edit and delete buttons for each customer', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Navigate to customers page
    const nameInput = screen.getByPlaceholderText('Enter your name')
    await user.type(nameInput, 'Test User')
    
    const enterButton = screen.getByRole('button', { name: 'Enter Application' })
    await user.click(enterButton)

    // Wait for customers to load
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument()
    })

    // Check that action buttons are present
    const editButtons = screen.getAllByRole('button', { name: 'Edit' })
    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })

    expect(editButtons.length).toBeGreaterThan(0)
    expect(deleteButtons.length).toBeGreaterThan(0)
    expect(editButtons.length).toBe(deleteButtons.length) // Should have same number
  })
})