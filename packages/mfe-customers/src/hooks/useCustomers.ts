import { useCallback } from 'react';
import { useCustomerStore } from '../store/customerStore';
import type { Customer } from '../store/customerStore';
import { customerService } from '../services/customerService';

export const useCustomers = () => {
  const {
    customers,
    loading,
    error,
    setCustomers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    setLoading,
    setError,
  } = useCustomerStore();

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const fetchedCustomers = await customerService.getCustomers();
      setCustomers(Array.isArray(fetchedCustomers) ? fetchedCustomers : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  }, [setCustomers, setLoading, setError]);

  const createCustomer = useCallback(async (customerData: Omit<Customer, 'id'>) => {
    setLoading(true);
    setError(null);
    
    try {
      const newCustomer = await customerService.createCustomer(customerData);
      addCustomer(newCustomer);
      return newCustomer;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create customer');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [addCustomer, setLoading, setError]);

  const editCustomer = useCallback(async (id: number, customerData: Partial<Customer>) => {
    setLoading(true);
    setError(null);
    
    try {
      const updatedCustomer = await customerService.updateCustomer(id, customerData);
      updateCustomer(id, updatedCustomer);
      return updatedCustomer;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update customer');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [updateCustomer, setLoading, setError]);

  const removeCustomer = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    
    try {
      await customerService.deleteCustomer(id);
      deleteCustomer(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete customer');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [deleteCustomer, setLoading, setError]);

  return {
    customers: customers || [],
    loading,
    error,
    fetchCustomers,
    createCustomer,
    editCustomer,
    removeCustomer,
  };
};