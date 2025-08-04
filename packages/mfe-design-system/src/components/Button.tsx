import React from 'react';
import { colors } from '../tokens/colors';
import { spacing, borderRadius } from '../tokens/spacing';
import { typography } from '../tokens/typography';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  fullWidth = false,
}) => {
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: typography.fontFamily.sans.join(', '),
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight.tight,
    borderRadius: borderRadius.md,
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    textDecoration: 'none',
    width: fullWidth ? '100%' : 'auto',
    outline: 'none',
    position: 'relative',
    ...(disabled && {
      opacity: 0.6,
      cursor: 'not-allowed',
    }),
  };

  const sizeStyles = {
    sm: {
      fontSize: typography.fontSize.sm,
      padding: `${spacing[2]} ${spacing[3]}`,
      minHeight: '2rem',
    },
    md: {
      fontSize: typography.fontSize.base,
      padding: `${spacing[3]} ${spacing[4]}`,
      minHeight: '2.5rem',
    },
    lg: {
      fontSize: typography.fontSize.lg,
      padding: `${spacing[4]} ${spacing[6]}`,
      minHeight: '3rem',
    },
  };

  const variantStyles = {
    primary: {
      backgroundColor: colors.primary[500],
      color: colors.white,
      borderColor: colors.primary[500],
      ':hover': !disabled && {
        backgroundColor: colors.primary[600],
        borderColor: colors.primary[600],
      },
      ':focus': {
        boxShadow: `0 0 0 3px ${colors.primary[500]}33`,
      },
    },
    secondary: {
      backgroundColor: colors.background.primary,
      color: colors.text.primary,
      borderColor: colors.border.medium,
      ':hover': !disabled && {
        backgroundColor: colors.background.secondary,
        borderColor: colors.border.dark,
      },
      ':focus': {
        boxShadow: `0 0 0 3px ${colors.primary[500]}33`,
      },
    },
    danger: {
      backgroundColor: colors.error[500],
      color: colors.white,
      borderColor: colors.error[500],
      ':hover': !disabled && {
        backgroundColor: colors.error[600],
        borderColor: colors.error[600],
      },
      ':focus': {
        boxShadow: `0 0 0 3px ${colors.error[500]}33`,
      },
    },
    ghost: {
      backgroundColor: 'transparent',
      color: colors.text.primary,
      borderColor: 'transparent',
      ':hover': !disabled && {
        backgroundColor: colors.background.secondary,
      },
      ':focus': {
        boxShadow: `0 0 0 3px ${colors.primary[500]}33`,
      },
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={combinedStyles}
      onMouseEnter={(e) => {
        if (!disabled && variantStyles[variant][':hover']) {
          Object.assign(e.currentTarget.style, variantStyles[variant][':hover']);
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          Object.assign(e.currentTarget.style, variantStyles[variant]);
        }
      }}
      onFocus={(e) => {
        if (variantStyles[variant][':focus']) {
          Object.assign(e.currentTarget.style, {
            ...variantStyles[variant],
            ...variantStyles[variant][':focus'],
          });
        }
      }}
      onBlur={(e) => {
        Object.assign(e.currentTarget.style, variantStyles[variant]);
      }}
    >
      {children}
    </button>
  );
};