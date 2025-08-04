import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setupServer } from 'msw/node'
import { apiHandlers } from '../mocks/api'
import App from '../../App'
import { BrowserRouter } from 'react-router-dom'

// Setup MSW server
const server = setupServer(...apiHandlers)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

// Helper to render with router when needed
const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Basic Functionality Tests', () => {
  it('renders the welcome screen correctly', async () => {
    render(<App />)

    // Check that all welcome screen elements are present
    expect(screen.getByText('Welcome')).toBeInTheDocument()
    expect(screen.getByText('Enter your name to access the customer management system')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter your name')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Enter Application' })).toBeInTheDocument()
  })

  it('enables button when name is entered', async () => {
    const user = userEvent.setup()
    render(<App />)

    const nameInput = screen.getByPlaceholderText('Enter your name')
    const enterButton = screen.getByRole('button', { name: 'Enter Application' })

    // Button should be disabled initially
    expect(enterButton).toBeDisabled()

    // Type in name
    await user.type(nameInput, 'Test User')

    // Button should be enabled now
    expect(enterButton).toBeEnabled()
  })

  it('navigates to customers page when form is submitted', async () => {
    const user = userEvent.setup()
    render(<App />)

    const nameInput = screen.getByPlaceholderText('Enter your name')
    const enterButton = screen.getByRole('button', { name: 'Enter Application' })

    await user.type(nameInput, 'Test User')
    await user.click(enterButton)

    // Should navigate to customers page
    await waitFor(() => {
      expect(window.location.pathname).toBe('/customers')
    })
  })

  it('displays customer list with mock data', async () => {
    // Start directly on customers page to test the page itself
    window.history.pushState({}, 'Customer List', '/customers')
    
    render(<App />)

    // Wait for the page to load and check for customer management heading
    await waitFor(() => {
      expect(screen.getByText('Customer Management')).toBeInTheDocument()
    })

    // Check that mock customers are displayed
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('Bob Johnson')).toBeInTheDocument()

    // Check salary and valuation display
    expect(screen.getByText('$50,000')).toBeInTheDocument()
    expect(screen.getByText('$75,000')).toBeInTheDocument()
    expect(screen.getByText('$65,000')).toBeInTheDocument()
  })

  it('shows add customer button', async () => {
    window.history.pushState({}, 'Customer List', '/customers')
    
    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('Customer Management')).toBeInTheDocument()
    })

    // Check for add customer button
    const addButton = screen.getByRole('button', { name: 'Add New Customer' })
    expect(addButton).toBeInTheDocument()
  })

  it('shows edit and delete buttons for each customer', async () => {
    window.history.pushState({}, 'Customer List', '/customers')
    
    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument()
    })

    // Check for action buttons
    const editButtons = screen.getAllByRole('button', { name: 'Edit' })
    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })

    // Should have 3 edit buttons and 3 delete buttons (one for each customer)
    expect(editButtons).toHaveLength(3)
    expect(deleteButtons).toHaveLength(3)
  })

  it('opens add customer form when add button is clicked', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, 'Customer List', '/customers')
    
    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('Customer Management')).toBeInTheDocument()
    })

    // Click add customer button
    const addButton = screen.getByRole('button', { name: 'Add New Customer' })
    await user.click(addButton)

    // Check if form appears (there will be 2 "Add New Customer" texts: button and heading)
    await waitFor(() => {
      expect(screen.getAllByText('Add New Customer')).toHaveLength(2) // button + heading
      expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/salary/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/company valuation/i)).toBeInTheDocument()
    })

    // Check for form buttons
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Create' })).toBeInTheDocument()
  })

  it('can cancel add customer form', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, 'Customer List', '/customers')
    
    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('Customer Management')).toBeInTheDocument()
    })

    // Open form
    const addButton = screen.getByRole('button', { name: 'Add New Customer' })
    await user.click(addButton)

    await waitFor(() => {
      expect(screen.getAllByText('Add New Customer')).toHaveLength(2) // button + heading
    })

    // Cancel form
    const cancelButton = screen.getByRole('button', { name: 'Cancel' })
    await user.click(cancelButton)

    // Form should close (only button should remain, not the heading)
    await waitFor(() => {
      expect(screen.getAllByText('Add New Customer')).toHaveLength(1) // only button remains
    })
  })
})