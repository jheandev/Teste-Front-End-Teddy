import React, { useState, useEffect } from 'react';
import { Button, Input, Modal } from '@teddy/design-system';
import type { Customer } from '../store/customerStore';

interface CustomerFormData {
  name: string;
  salary: string;
  companyValuation: string;
}

interface CustomerFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Customer, 'id'>) => Promise<void>;
  editingCustomer: Customer | null;
  loading: boolean;
}

export const CustomerForm: React.FC<CustomerFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editingCustomer,
  loading,
}) => {
  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    salary: '',
    companyValuation: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<CustomerFormData>>({});

  useEffect(() => {
    if (editingCustomer) {
      setFormData({
        name: editingCustomer.name,
        salary: editingCustomer.salary.toString(),
        companyValuation: editingCustomer.companyValuation.toString(),
      });
    } else {
      setFormData({
        name: '',
        salary: '',
        companyValuation: '',
      });
    }
    setFormErrors({});
  }, [editingCustomer, isOpen]);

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

      await onSubmit(customerData);
      onClose();
    } catch (err) {
      console.error('Error saving customer:', err);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      salary: '',
      companyValuation: '',
    });
    setFormErrors({});
    onClose();
  };

  const actionsStyles: React.CSSProperties = {
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    marginTop: '24px',
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
      size="md"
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

        <div style={actionsStyles}>
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={loading}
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
  );
};