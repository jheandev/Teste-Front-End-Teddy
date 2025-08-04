import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { customerService } from '../customerService'
import type { Customer } from '../../store/customerStore'

const mockCustomer: Customer = {
  id: 1,
  name: 'John Doe',
  salary: 50000,
  companyValuation: 1000000,
}

const mockFetch = vi.fn()
global.fetch = mockFetch

describe('Customer Service', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('getCustomers', () => {
    it('fetches customers successfully', async () => {
      const mockCustomers = [mockCustomer]
      const mockApiResponse = {
        clients: mockCustomers,
        totalPages: 1,
        currentPage: 1
      }
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockApiResponse),
      })

      const result = await customerService.getCustomers()

      expect(mockFetch).toHaveBeenCalledWith('https://boasorte.teddybackoffice.com.br/users')
      expect(result).toEqual(mockCustomers)
    })

    it('returns empty array when response is not an array', async () => {
      const nonArrayResponse = { 
        clients: 'not an array',
        totalPages: 1,
        currentPage: 1
      }
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(nonArrayResponse),
      })

      const result = await customerService.getCustomers()

      expect(result).toEqual([])
    })

    it('throws error on HTTP error status', async () => {
      mockFetch.mockResolvedValue({
        ok: false,
        status: 404,
      })

      await expect(customerService.getCustomers()).rejects.toThrow('Failed to fetch customers')
    })

    it('throws error on network failure', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'))

      await expect(customerService.getCustomers()).rejects.toThrow('Failed to fetch customers')
    })
  })

  describe('createCustomer', () => {
    it('creates customer successfully', async () => {
      const newCustomerData = {
        name: 'John Doe',
        salary: 50000,
        companyValuation: 1000000,
      }

      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockCustomer),
      })

      const result = await customerService.createCustomer(newCustomerData)

      expect(mockFetch).toHaveBeenCalledWith('https://boasorte.teddybackoffice.com.br/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newCustomerData),
      })
      expect(result).toEqual(mockCustomer)
    })

    it('throws error on HTTP error status', async () => {
      mockFetch.mockResolvedValue({
        ok: false,
        status: 400,
      })

      const newCustomerData = {
        name: 'John Doe',
        salary: 50000,
        companyValuation: 1000000,
      }

      await expect(customerService.createCustomer(newCustomerData)).rejects.toThrow('Failed to create customer')
    })

    it('throws error on network failure', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'))

      const newCustomerData = {
        name: 'John Doe',
        salary: 50000,
        companyValuation: 1000000,
      }

      await expect(customerService.createCustomer(newCustomerData)).rejects.toThrow('Failed to create customer')
    })
  })

  describe('updateCustomer', () => {
    it('updates customer successfully', async () => {
      const updateData = { name: 'John Updated' }
      const updatedCustomer = { ...mockCustomer, ...updateData }

      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(updatedCustomer),
      })

      const result = await customerService.updateCustomer(1, updateData)

      expect(mockFetch).toHaveBeenCalledWith('https://boasorte.teddybackoffice.com.br/users/1', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      })
      expect(result).toEqual(updatedCustomer)
    })

    it('throws error on HTTP error status', async () => {
      mockFetch.mockResolvedValue({
        ok: false,
        status: 404,
      })

      await expect(customerService.updateCustomer(1, { name: 'Updated' })).rejects.toThrow('Failed to update customer')
    })

    it('throws error on network failure', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'))

      await expect(customerService.updateCustomer(1, { name: 'Updated' })).rejects.toThrow('Failed to update customer')
    })
  })

  describe('deleteCustomer', () => {
    it('deletes customer successfully', async () => {
      mockFetch.mockResolvedValue({
        ok: true,
      })

      await customerService.deleteCustomer(1)

      expect(mockFetch).toHaveBeenCalledWith('https://boasorte.teddybackoffice.com.br/users/1', {
        method: 'DELETE',
      })
    })

    it('throws error on HTTP error status', async () => {
      mockFetch.mockResolvedValue({
        ok: false,
        status: 404,
      })

      await expect(customerService.deleteCustomer(1)).rejects.toThrow('Failed to delete customer')
    })

    it('throws error on network failure', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'))

      await expect(customerService.deleteCustomer(1)).rejects.toThrow('Failed to delete customer')
    })
  })
})