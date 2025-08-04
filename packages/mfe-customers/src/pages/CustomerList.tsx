import React, { useEffect, useState } from 'react';
import { Button, colors, typography, spacing } from '@teddy/design-system';
import { useCustomers } from '../hooks/useCustomers';
import type { Customer } from '../store/customerStore';
import { CustomerCard } from '../components/CustomerCard';
import { CustomerForm } from '../features/CustomerForm';

export const CustomerList: React.FC = () => {
  const { customers, loading, error, fetchCustomers, createCustomer, editCustomer, removeCustomer } = useCustomers();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const openCreateModal = () => {
    setEditingCustomer(null);
    setIsModalOpen(true);
  };

  const openEditModal = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCustomer(null);
  };

  const handleSubmit = async (customerData: Omit<Customer, 'id'>) => {
    if (editingCustomer) {
      await editCustomer(editingCustomer.id, customerData);
    } else {
      await createCustomer(customerData);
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

  const containerStyles: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: colors.background.secondary,
    padding: spacing[8],
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  const headerStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[8],
    maxWidth: '1200px',
    margin: `0 auto ${spacing[8]} auto`,
  };

  const titleStyles: React.CSSProperties = {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    margin: 0,
  };

  const contentStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const errorStyles: React.CSSProperties = {
    backgroundColor: colors.error[50],
    border: `1px solid ${colors.error[200]}`,
    color: colors.error[700],
    padding: spacing[4],
    borderRadius: '8px',
    marginBottom: spacing[6],
    fontSize: typography.fontSize.sm,
  };

  const loadingStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '200px',
    flexDirection: 'column',
    gap: spacing[4],
  };

  const spinnerStyles: React.CSSProperties = {
    width: '48px',
    height: '48px',
    border: `4px solid ${colors.border.light}`,
    borderTop: `4px solid ${colors.primary[500]}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  };

  const emptyStateStyles: React.CSSProperties = {
    textAlign: 'center' as const,
    padding: `${spacing[12]} ${spacing[4]}`,
  };

  const emptyTitleStyles: React.CSSProperties = {
    fontSize: typography.fontSize.lg,
    color: colors.text.secondary,
    marginBottom: spacing[4],
    fontWeight: typography.fontWeight.medium,
  };

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: spacing[6],
  };

  if (loading && customers.length === 0) {
    return (
      <div style={containerStyles}>
        <div style={loadingStyles}>
          <div style={spinnerStyles}></div>
          <p style={{ color: colors.text.secondary, fontSize: typography.fontSize.base }}>
            Loading customers...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyles}>
      <div style={headerStyles}>
        <h1 style={titleStyles}>Customer Management</h1>
        <Button onClick={openCreateModal}>
          Add New Customer
        </Button>
      </div>

      <div style={contentStyles}>
        {error && (
          <div style={errorStyles}>
            {error}
          </div>
        )}

        {(!customers || customers.length === 0) && !loading ? (
          <div style={emptyStateStyles}>
            <p style={emptyTitleStyles}>No customers found</p>
            <Button onClick={openCreateModal}>
              Create Your First Customer
            </Button>
          </div>
        ) : (
          <div style={gridStyles}>
            {Array.isArray(customers) && customers.map((customer) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                onEdit={openEditModal}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        <CustomerForm
          isOpen={isModalOpen}
          onClose={closeModal}
          onSubmit={handleSubmit}
          editingCustomer={editingCustomer}
          loading={loading}
        />
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};