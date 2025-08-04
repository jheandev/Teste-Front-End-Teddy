import React from 'react';
import { Button, colors, typography, spacing } from '@teddy/design-system';

interface WelcomeScreenProps {
  onContinue: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onContinue }) => {
  const containerStyles: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: colors.primary[500],
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing[8],
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: colors.white,
    padding: spacing[12],
    borderRadius: '16px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    textAlign: 'center' as const,
    maxWidth: '500px',
    width: '100%',
  };

  const titleStyles: React.CSSProperties = {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing[4],
    margin: 0,
  };

  const subtitleStyles: React.CSSProperties = {
    fontSize: typography.fontSize.lg,
    color: colors.text.secondary,
    marginBottom: spacing[8],
    lineHeight: '1.6',
  };

  const featureListStyles: React.CSSProperties = {
    listStyle: 'none',
    padding: 0,
    margin: `${spacing[6]} 0`,
    textAlign: 'left' as const,
  };

  const featureItemStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: spacing[3],
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  };

  const checkIconStyles: React.CSSProperties = {
    width: '20px',
    height: '20px',
    backgroundColor: colors.primary[500],
    borderRadius: '50%',
    marginRight: spacing[3],
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.white,
    fontSize: '12px',
    fontWeight: typography.fontWeight.bold,
  };

  return (
    <div style={containerStyles}>
      <div style={cardStyles}>
        <h1 style={titleStyles}>Welcome to Teddy</h1>
        <p style={subtitleStyles}>
          Your comprehensive customer management solution
        </p>
        
        <ul style={featureListStyles}>
          <li style={featureItemStyles}>
            <span style={checkIconStyles}>✓</span>
            Manage customer information
          </li>
          <li style={featureItemStyles}>
            <span style={checkIconStyles}>✓</span>
            Track salary and company valuation
          </li>
          <li style={featureItemStyles}>
            <span style={checkIconStyles}>✓</span>
            Easy CRUD operations
          </li>
          <li style={featureItemStyles}>
            <span style={checkIconStyles}>✓</span>
            Modern and responsive design
          </li>
        </ul>

        <Button onClick={onContinue} size="lg">
          Get Started
        </Button>
      </div>
    </div>
  );
};