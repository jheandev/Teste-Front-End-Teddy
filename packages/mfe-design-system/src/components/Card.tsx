import React from 'react';
import { colors } from '../tokens/colors';
import { spacing, borderRadius, shadows } from '../tokens/spacing';
import { typography } from '../tokens/typography';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: 'sm' | 'base' | 'md' | 'lg';
  hover?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  shadow = 'base',
  hover = false,
  onClick,
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const paddingStyles = {
    sm: spacing[4],
    md: spacing[6],
    lg: spacing[8],
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.lg,
    border: `1px solid ${colors.border.light}`,
    boxShadow: hover && isHovered ? shadows.md : shadows[shadow],
    padding: paddingStyles[padding],
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: onClick ? 'pointer' : 'auto',
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  return (
    <div
      className={className}
      style={cardStyles}
      onClick={onClick}
      onMouseEnter={() => hover && setIsHovered(true)}
      onMouseLeave={() => hover && setIsHovered(false)}
    >
      {children}
    </div>
  );
};