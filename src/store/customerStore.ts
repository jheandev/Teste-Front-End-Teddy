import { create } from 'zustand';

export interface Customer {
  id: number;
  name: string;
  salary: number;
  companyValuation: number;
}

interface CustomerStore {
  customers: Customer[];
  loading: boolean;
  error: string | null;
  setCustomers: (customers: Customer[]) => void;
  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: number, customer: Partial<Customer>) => void;
  deleteCustomer: (id: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useCustomerStore = create<CustomerStore>((set) => ({
  customers: [],
  loading: false,
  error: null,
  setCustomers: (customers) => set({ customers: Array.isArray(customers) ? customers : [] }),
  addCustomer: (customer) =>
    set((state) => ({ 
      customers: Array.isArray(state.customers) ? [...state.customers, customer] : [customer] 
    })),
  updateCustomer: (id, updatedCustomer) =>
    set((state) => ({
      customers: Array.isArray(state.customers) 
        ? state.customers.map((customer) =>
            customer.id === id ? { ...customer, ...updatedCustomer } : customer
          )
        : [],
    })),
  deleteCustomer: (id) =>
    set((state) => ({
      customers: Array.isArray(state.customers) 
        ? state.customers.filter((customer) => customer.id !== id)
        : [],
    })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));