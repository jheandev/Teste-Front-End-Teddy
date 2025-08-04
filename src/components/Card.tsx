import React from 'react';
import type { Customer } from '../store/customerStore';
import { Button } from './Button';

interface CardProps {
  customer: Customer;
  onEdit: (customer: Customer) => void;
  onDelete: (id: number) => void;
}

export const Card: React.FC<CardProps> = ({ customer, onEdit, onDelete }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{customer.name}</h3>
        <div className="space-y-1 text-sm text-gray-600">
          <p>
            <span className="font-medium">Salary:</span> {formatCurrency(customer.salary)}
          </p>
          <p>
            <span className="font-medium">Company Valuation:</span> {formatCurrency(customer.companyValuation)}
          </p>
        </div>
      </div>
      
      <div className="flex gap-2 justify-end">
        <Button
          variant="secondary"
          onClick={() => onEdit(customer)}
          className="text-sm px-3 py-1"
        >
          Edit
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(customer.id)}
          className="text-sm px-3 py-1"
        >
          Delete
        </Button>
      </div>
    </div>
  );
};