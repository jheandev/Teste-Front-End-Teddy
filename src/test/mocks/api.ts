import { http, HttpResponse } from 'msw'
import type { Customer } from '../../store/customerStore'

// Mock data
const mockCustomers: Customer[] = [
  {
    id: 1,
    name: 'John Doe',
    salary: 50000,
    companyValuation: 1000000,
  },
  {
    id: 2,
    name: 'Jane Smith',
    salary: 75000,
    companyValuation: 2000000,
  },
  {
    id: 3,
    name: 'Bob Johnson',
    salary: 65000,
    companyValuation: 1500000,
  },
]

// MSW API Handlers
export const apiHandlers = [
  // GET /users - Fetch all customers
  http.get('https://boasorte.teddybackoffice.com.br/users', () => {
    return HttpResponse.json({
      clients: mockCustomers,
      totalPages: 1,
      currentPage: 1,
    })
  }),

  // POST /users - Create new customer
  http.post('https://boasorte.teddybackoffice.com.br/users', async ({ request }) => {
    const newCustomer = await request.json() as Omit<Customer, 'id'>
    const createdCustomer: Customer = {
      ...newCustomer,
      id: Date.now(), // Simple ID generation for tests
    }
    
    mockCustomers.push(createdCustomer)
    
    return HttpResponse.json(createdCustomer, { status: 201 })
  }),

  // PATCH /users/:id - Update customer
  http.patch('https://boasorte.teddybackoffice.com.br/users/:id', async ({ params, request }) => {
    const id = Number(params.id)
    const updates = await request.json() as Partial<Customer>
    
    const customerIndex = mockCustomers.findIndex(c => c.id === id)
    
    if (customerIndex === -1) {
      return HttpResponse.json({ error: 'Customer not found' }, { status: 404 })
    }
    
    mockCustomers[customerIndex] = { ...mockCustomers[customerIndex], ...updates }
    
    return HttpResponse.json(mockCustomers[customerIndex])
  }),

  // DELETE /users/:id - Delete customer
  http.delete('https://boasorte.teddybackoffice.com.br/users/:id', ({ params }) => {
    const id = Number(params.id)
    const customerIndex = mockCustomers.findIndex(c => c.id === id)
    
    if (customerIndex === -1) {
      return HttpResponse.json({ error: 'Customer not found' }, { status: 404 })
    }
    
    mockCustomers.splice(customerIndex, 1)
    
    return HttpResponse.json(null, { status: 204 })
  }),
]

// Error handlers for testing error scenarios
export const errorHandlers = [
  // Server error
  http.get('https://boasorte.teddybackoffice.com.br/users', () => {
    return HttpResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }),

  // Network error
  http.post('https://boasorte.teddybackoffice.com.br/users', () => {
    return HttpResponse.error()
  }),
]