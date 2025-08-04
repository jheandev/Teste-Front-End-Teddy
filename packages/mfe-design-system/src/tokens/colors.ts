// Design tokens - Color palette following modern design system
export const colors = {
  // Primary brand colors
  primary: {
    50: '#F0F4FF',
    100: '#E5EDFF',
    200: '#D0DDFF',
    300: '#B4C6FF',
    400: '#9CA3FF',
    500: '#4F46E5', // Main primary color
    600: '#4338CA',
    700: '#3730A3',
    800: '#312E81',
    900: '#1E1B4B',
  },
  
  // Neutral grays
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  
  // Semantic colors
  success: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
  },
  
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
  },
  
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
  },
  
  // Common semantic mappings
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  
  // Text colors
  text: {
    primary: '#111827',    // gray-900
    secondary: '#6B7280',  // gray-500
    tertiary: '#9CA3AF',   // gray-400
    inverse: '#FFFFFF',    // white
    disabled: '#D1D5DB',   // gray-300
  },
  
  // Background colors
  background: {
    primary: '#FFFFFF',    // white
    secondary: '#F9FAFB',  // gray-50
    tertiary: '#F3F4F6',   // gray-100
    dark: '#111827',       // gray-900
  },
  
  // Border colors
  border: {
    light: '#E5E7EB',      // gray-200
    medium: '#D1D5DB',     // gray-300
    dark: '#9CA3AF',       // gray-400
  }
} as const

export type ColorToken = typeof colors