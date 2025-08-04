import React, { useState } from 'react';
import { colors } from '../tokens/colors';
import { spacing, borderRadius } from '../tokens/spacing';
import { typography } from '../tokens/typography';

interface InputProps {
  label?: string;
  type?: 'text' | 'email' | 'password' | 'number';
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  disabled = false,
  className = '',
  id,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputId = id || React.useId();

  const labelStyles: React.CSSProperties = {
    display: 'block',
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing[2],
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  const inputStyles: React.CSSProperties = {
    width: '100%',
    padding: `${spacing[3]} ${spacing[4]}`,
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.sans.join(', '),
    lineHeight: typography.lineHeight.tight,
    color: colors.text.primary,
    backgroundColor: disabled ? colors.background.tertiary : colors.background.primary,
    border: `1px solid ${error ? colors.error[500] : isFocused ? colors.primary[500] : colors.border.medium}`,
    borderRadius: borderRadius.md,
    outline: 'none',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: disabled ? 'not-allowed' : 'text',
    ...(isFocused && !error && {
      borderColor: colors.primary[500],
      boxShadow: `0 0 0 3px ${colors.primary[500]}1a`,
    }),
    ...(error && {
      borderColor: colors.error[500],
    }),
  };

  const errorStyles: React.CSSProperties = {
    marginTop: spacing[1],
    fontSize: typography.fontSize.sm,
    color: colors.error[600],
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  const containerStyles: React.CSSProperties = {
    marginBottom: spacing[4],
  };

  const requiredStyles: React.CSSProperties = {
    color: colors.error[500],
    marginLeft: spacing[1],
  };

  return (
    <div style={containerStyles} className={className}>
      {label && (
        <label htmlFor={inputId} style={labelStyles}>
          {label}
          {required && <span style={requiredStyles}>*</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        style={inputStyles}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {error && <div style={errorStyles}>{error}</div>}
      <style>{`
        #${inputId}::placeholder {
          color: ${colors.text.tertiary};
        }
      `}</style>
    </div>
  );
};