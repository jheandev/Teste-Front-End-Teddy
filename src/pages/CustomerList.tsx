import React, { useEffect, useState } from 'react';
import { useCustomers } from '../hooks/useCustomers';
import type { Customer } from '../store/customerStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';

interface CustomerFormData {
  name: string;
  salary: string;
  companyValuation: string;
}

export const CustomerList: React.FC = () => {
  const { customers, loading, error, fetchCustomers, createCustomer, editCustomer, removeCustomer } = useCustomers();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    salary: '',
    companyValuation: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<CustomerFormData>>({});

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const resetForm = () => {
    setFormData({
      name: '',
      salary: '',
      companyValuation: '',
    });
    setFormErrors({});
    setEditingCustomer(null);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (customer: Customer) => {
    setFormData({
      name: customer.name,
      salary: customer.salary.toString(),
      companyValuation: customer.companyValuation.toString(),
    });
    setEditingCustomer(customer);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const validateForm = (): boolean => {
    const errors: Partial<CustomerFormData> = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.salary.trim()) {
      errors.salary = 'Salary is required';
    } else if (isNaN(Number(formData.salary)) || Number(formData.salary) <= 0) {
      errors.salary = 'Salary must be a positive number';
    }

    if (!formData.companyValuation.trim()) {
      errors.companyValuation = 'Company valuation is required';
    } else if (isNaN(Number(formData.companyValuation)) || Number(formData.companyValuation) <= 0) {
      errors.companyValuation = 'Company valuation must be a positive number';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const customerData = {
        name: formData.name.trim(),
        salary: Number(formData.salary),
        companyValuation: Number(formData.companyValuation),
      };

      if (editingCustomer) {
        await editCustomer(editingCustomer.id, customerData);
      } else {
        await createCustomer(customerData);
      }

      closeModal();
    } catch (err) {
      console.error('Error saving customer:', err);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await removeCustomer(id);
      } catch (err) {
        console.error('Error deleting customer:', err);
      }
    }
  };

  if (loading && customers.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading customers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
          <Button onClick={openCreateModal}>
            Add New Customer
          </Button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {(!Array.isArray(customers) || customers.length === 0) && !loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No customers found</p>
            <Button onClick={openCreateModal}>
              Create Your First Customer
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.isArray(customers) && customers.map((customer) => (
              <Card
                key={customer.id}
                customer={customer}
                onEdit={openEditModal}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
        >
          <form onSubmit={handleSubmit}>
            <Input
              label="Name"
              value={formData.name}
              onChange={(value) => setFormData({ ...formData, name: value })}
              placeholder="Enter customer name"
              required
              error={formErrors.name}
            />

            <Input
              label="Salary"
              type="number"
              value={formData.salary}
              onChange={(value) => setFormData({ ...formData, salary: value })}
              placeholder="Enter salary"
              required
              error={formErrors.salary}
            />

            <Input
              label="Company Valuation"
              type="number"
              value={formData.companyValuation}
              onChange={(value) => setFormData({ ...formData, companyValuation: value })}
              placeholder="Enter company valuation"
              required
              error={formErrors.companyValuation}
            />

            <div className="flex gap-3 justify-end mt-6">
              <Button
                type="button"
                variant="secondary"
                onClick={closeModal}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
              >
                {loading ? 'Saving...' : editingCustomer ? 'Update' : 'Create'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};