import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useCustomers } from '../useCustomers'
import { useCustomerStore } from '../../store/customerStore'
import { customerService } from '../../services/customerService'
import type { Customer } from '../../store/customerStore'

// Mock the customer service
vi.mock('../../services/customerService')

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

describe('useCustomers Hook', () => {
  beforeEach(() => {
    // Reset store state before each test
    useCustomerStore.setState({
      customers: [],
      loading: false,
      error: null,
    })
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  it('returns initial state correctly', () => {
    const { result } = renderHook(() => useCustomers())

    expect(result.current.customers).toEqual([])
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('fetches customers successfully', async () => {
    const mockGetCustomers = vi.mocked(customerService.getCustomers)
    mockGetCustomers.mockResolvedValue([mockCustomer, mockCustomer2])

    const { result } = renderHook(() => useCustomers())

    await act(async () => {
      await result.current.fetchCustomers()
    })

    expect(mockGetCustomers).toHaveBeenCalledTimes(1)
    expect(result.current.customers).toEqual([mockCustomer, mockCustomer2])
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('handles fetch customers error', async () => {
    const mockGetCustomers = vi.mocked(customerService.getCustomers)
    const errorMessage = 'Failed to fetch customers'
    mockGetCustomers.mockRejectedValue(new Error(errorMessage))

    const { result } = renderHook(() => useCustomers())

    await act(async () => {
      await result.current.fetchCustomers()
    })

    expect(result.current.customers).toEqual([])
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(errorMessage)
  })

  it('sets loading state during fetch', async () => {
    const mockGetCustomers = vi.mocked(customerService.getCustomers)
    mockGetCustomers.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve([]), 100)))

    const { result } = renderHook(() => useCustomers())

    act(() => {
      result.current.fetchCustomers()
    })

    expect(result.current.loading).toBe(true)
  })

  it('creates customer successfully', async () => {
    const mockCreateCustomer = vi.mocked(customerService.createCustomer)
    mockCreateCustomer.mockResolvedValue(mockCustomer)

    const { result } = renderHook(() => useCustomers())
    const newCustomerData = {
      name: 'John Doe',
      salary: 50000,
      companyValuation: 1000000,
    }

    await act(async () => {
      const createdCustomer = await result.current.createCustomer(newCustomerData)
      expect(createdCustomer).toEqual(mockCustomer)
    })

    expect(mockCreateCustomer).toHaveBeenCalledWith(newCustomerData)
    expect(result.current.customers).toEqual([mockCustomer])
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('handles create customer error', async () => {
    const mockCreateCustomer = vi.mocked(customerService.createCustomer)
    const errorMessage = 'Failed to create customer'
    mockCreateCustomer.mockRejectedValue(new Error(errorMessage))

    const { result } = renderHook(() => useCustomers())
    const newCustomerData = {
      name: 'John Doe',
      salary: 50000,
      companyValuation: 1000000,
    }

    await act(async () => {
      try {
        await result.current.createCustomer(newCustomerData)
      } catch (error) {
        expect(error).toBeInstanceOf(Error)
      }
    })

    expect(result.current.error).toBe(errorMessage)
    expect(result.current.loading).toBe(false)
  })

  it('edits customer successfully', async () => {
    const mockUpdateCustomer = vi.mocked(customerService.updateCustomer)
    const updatedCustomer = { ...mockCustomer, name: 'John Updated' }
    mockUpdateCustomer.mockResolvedValue(updatedCustomer)

    // Set initial state with a customer
    useCustomerStore.setState({ customers: [mockCustomer] })

    const { result } = renderHook(() => useCustomers())
    const updateData = { name: 'John Updated' }

    await act(async () => {
      const editedCustomer = await result.current.editCustomer(1, updateData)
      expect(editedCustomer).toEqual(updatedCustomer)
    })

    expect(mockUpdateCustomer).toHaveBeenCalledWith(1, updateData)
    expect(result.current.customers[0].name).toBe('John Updated')
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('handles edit customer error', async () => {
    const mockUpdateCustomer = vi.mocked(customerService.updateCustomer)
    const errorMessage = 'Failed to update customer'
    mockUpdateCustomer.mockRejectedValue(new Error(errorMessage))

    const { result } = renderHook(() => useCustomers())

    await act(async () => {
      try {
        await result.current.editCustomer(1, { name: 'Updated' })
      } catch (error) {
        expect(error).toBeInstanceOf(Error)
      }
    })

    expect(result.current.error).toBe(errorMessage)
    expect(result.current.loading).toBe(false)
  })

  it('removes customer successfully', async () => {
    const mockDeleteCustomer = vi.mocked(customerService.deleteCustomer)
    mockDeleteCustomer.mockResolvedValue()

    // Set initial state with customers
    useCustomerStore.setState({ customers: [mockCustomer, mockCustomer2] })

    const { result } = renderHook(() => useCustomers())

    await act(async () => {
      await result.current.removeCustomer(1)
    })

    expect(mockDeleteCustomer).toHaveBeenCalledWith(1)
    expect(result.current.customers).toEqual([mockCustomer2])
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('handles remove customer error', async () => {
    const mockDeleteCustomer = vi.mocked(customerService.deleteCustomer)
    const errorMessage = 'Failed to delete customer'
    mockDeleteCustomer.mockRejectedValue(new Error(errorMessage))

    const { result } = renderHook(() => useCustomers())

    await act(async () => {
      try {
        await result.current.removeCustomer(1)
      } catch (error) {
        expect(error).toBeInstanceOf(Error)
      }
    })

    expect(result.current.error).toBe(errorMessage)
    expect(result.current.loading).toBe(false)
  })

  it('ensures customers is always an array', () => {
    // Set customers to a non-array value
    useCustomerStore.setState({ customers: null as any })

    const { result } = renderHook(() => useCustomers())

    expect(Array.isArray(result.current.customers)).toBe(true)
    expect(result.current.customers).toEqual([])
  })
})