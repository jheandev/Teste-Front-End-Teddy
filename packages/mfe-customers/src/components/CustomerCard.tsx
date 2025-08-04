import React from 'react';
import { Card, Button, colors, typography, spacing } from '@teddy/design-system';
import type { Customer } from '../store/customerStore';

interface CustomerCardProps {
  customer: Customer;
  onEdit: (customer: Customer) => void;
  onDelete: (id: number) => void;
}

export const CustomerCard: React.FC<CustomerCardProps> = ({ customer, onEdit, onDelete }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const headerStyles: React.CSSProperties = {
    marginBottom: spacing[4],
  };

  const nameStyles: React.CSSProperties = {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[2],
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  const detailsStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing[1],
  };

  const detailRowStyles: React.CSSProperties = {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  const labelStyles: React.CSSProperties = {
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
  };

  const actionsStyles: React.CSSProperties = {
    display: 'flex',
    gap: spacing[2],
    justifyContent: 'flex-end',
    marginTop: spacing[4],
  };

  return (
    <Card hover shadow="md">
      <div style={headerStyles}>
        <h3 style={nameStyles}>{customer.name}</h3>
        <div style={detailsStyles}>
          <div style={detailRowStyles}>
            <span style={labelStyles}>Salary:</span> {formatCurrency(customer.salary)}
          </div>
          <div style={detailRowStyles}>
            <span style={labelStyles}>Company Valuation:</span> {formatCurrency(customer.companyValuation)}
          </div>
        </div>
      </div>
      
      <div style={actionsStyles}>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onEdit(customer)}
        >
          Edit
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(customer.id)}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
};