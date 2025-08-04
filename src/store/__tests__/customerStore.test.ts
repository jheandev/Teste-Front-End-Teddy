import { describe, it, expect, beforeEach } from 'vitest'
import { useCustomerStore } from '../customerStore'
import type { Customer } from '../customerStore'

const mockCustomer: Customer = {
  id: 1,
  name: 'John Doe',
  salary: 50000,
  companyValuation: 1000000,
}

const mockCustomer2: Customer = {
  id: 2,
  name: 'Jane Smith',
  salary: 75000,
  companyValuation: 2000000,
}

describe('Customer Store', () => {
  beforeEach(() => {
    // Reset store state before each test
    useCustomerStore.setState({
      customers: [],
      loading: false,
      error: null,
    })
  })

  it('initializes with empty state', () => {
    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([])
    expect(state.loading).toBe(false)
    expect(state.error).toBe(null)
  })

  it('sets customers correctly', () => {
    const { setCustomers } = useCustomerStore.getState()
    setCustomers([mockCustomer, mockCustomer2])

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([mockCustomer, mockCustomer2])
  })

  it('handles non-array input in setCustomers', () => {
    const { setCustomers } = useCustomerStore.getState()
    // @ts-expect-error - Testing runtime safety
    setCustomers(null)

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([])
  })

  it('adds a customer correctly', () => {
    const { addCustomer } = useCustomerStore.getState()
    addCustomer(mockCustomer)

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([mockCustomer])
  })

  it('adds customer to existing list', () => {
    const { setCustomers, addCustomer } = useCustomerStore.getState()
    setCustomers([mockCustomer])
    addCustomer(mockCustomer2)

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([mockCustomer, mockCustomer2])
  })

  it('handles adding customer when customers is not an array', () => {
    // Manually corrupt the state to test safety
    useCustomerStore.setState({ customers: null as any })
    
    const { addCustomer } = useCustomerStore.getState()
    addCustomer(mockCustomer)

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([mockCustomer])
  })

  it('updates a customer correctly', () => {
    const { setCustomers, updateCustomer } = useCustomerStore.getState()
    setCustomers([mockCustomer, mockCustomer2])
    
    const updatedData = { name: 'John Updated', salary: 60000 }
    updateCustomer(1, updatedData)

    const state = useCustomerStore.getState()
    expect(state.customers[0]).toEqual({
      ...mockCustomer,
      ...updatedData,
    })
    expect(state.customers[1]).toEqual(mockCustomer2)
  })

  it('handles updating when customer not found', () => {
    const { setCustomers, updateCustomer } = useCustomerStore.getState()
    setCustomers([mockCustomer])
    
    updateCustomer(999, { name: 'Not Found' })

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([mockCustomer])
  })

  it('handles updating when customers is not an array', () => {
    // Manually corrupt the state to test safety
    useCustomerStore.setState({ customers: null as any })
    
    const { updateCustomer } = useCustomerStore.getState()
    updateCustomer(1, { name: 'Updated' })

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([])
  })

  it('deletes a customer correctly', () => {
    const { setCustomers, deleteCustomer } = useCustomerStore.getState()
    setCustomers([mockCustomer, mockCustomer2])
    
    deleteCustomer(1)

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([mockCustomer2])
  })

  it('handles deleting non-existent customer', () => {
    const { setCustomers, deleteCustomer } = useCustomerStore.getState()
    setCustomers([mockCustomer])
    
    deleteCustomer(999)

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([mockCustomer])
  })

  it('handles deleting when customers is not an array', () => {
    // Manually corrupt the state to test safety
    useCustomerStore.setState({ customers: null as any })
    
    const { deleteCustomer } = useCustomerStore.getState()
    deleteCustomer(1)

    const state = useCustomerStore.getState()
    expect(state.customers).toEqual([])
  })

  it('sets loading state correctly', () => {
    const { setLoading } = useCustomerStore.getState()
    setLoading(true)

    expect(useCustomerStore.getState().loading).toBe(true)

    setLoading(false)
    expect(useCustomerStore.getState().loading).toBe(false)
  })

  it('sets error state correctly', () => {
    const { setError } = useCustomerStore.getState()
    const errorMessage = 'Something went wrong'
    
    setError(errorMessage)
    expect(useCustomerStore.getState().error).toBe(errorMessage)

    setError(null)
    expect(useCustomerStore.getState().error).toBe(null)
  })
})