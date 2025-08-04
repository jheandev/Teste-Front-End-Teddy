import React, { useEffect } from 'react';
import { colors } from '../tokens/colors';
import { spacing, borderRadius, shadows } from '../tokens/spacing';
import { typography } from '../tokens/typography';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closeOnBackdrop?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnBackdrop = true,
}) => {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeStyles = {
    sm: { maxWidth: '28rem' },
    md: { maxWidth: '32rem' },
    lg: { maxWidth: '42rem' },
    xl: { maxWidth: '48rem' },
  };

  const overlayStyles: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing[4],
    zIndex: 1000,
    backdropFilter: 'blur(4px)',
  };

  const modalStyles: React.CSSProperties = {
    position: 'relative',
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.xl,
    boxShadow: shadows['2xl'],
    width: '100%',
    maxHeight: '90vh',
    overflow: 'auto',
    fontFamily: typography.fontFamily.sans.join(', '),
    ...sizeStyles[size],
  };

  const headerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: `${spacing[6]} ${spacing[6]} ${spacing[4]} ${spacing[6]}`,
    borderBottom: `1px solid ${colors.border.light}`,
  };

  const titleStyles: React.CSSProperties = {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    margin: 0,
  };

  const closeButtonStyles: React.CSSProperties = {
    padding: spacing[1],
    borderRadius: borderRadius.md,
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.text.secondary,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const bodyStyles: React.CSSProperties = {
    padding: spacing[6],
  };

  return (
    <div
      style={overlayStyles}
      onClick={closeOnBackdrop ? onClose : undefined}
    >
      <div
        style={modalStyles}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div style={headerStyles}>
          <h2 id="modal-title" style={titleStyles}>
            {title}
          </h2>
          <button
            style={closeButtonStyles}
            onClick={onClose}
            aria-label="Close modal"
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.background.secondary;
              e.currentTarget.style.color = colors.text.primary;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = colors.text.secondary;
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 6l8 8M14 6l-8 8" />
            </svg>
          </button>
        </div>
        <div style={bodyStyles}>{children}</div>
      </div>
    </div>
  );
};