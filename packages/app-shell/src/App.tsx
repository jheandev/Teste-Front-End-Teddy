import React, { Suspense, useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { colors, typography, spacing } from '@teddy/design-system';

const CustomerApp = React.lazy(() => {
  console.log('Loading mfe_customers/CustomerApp...');
  return import('mfe_customers/CustomerApp').then(module => {
    console.log('Module loaded:', module);
    return module;
  }).catch(error => {
    console.error('Failed to load module:', error);
    throw error;
  });
});

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Module Federation Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          backgroundColor: colors.background.secondary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: spacing[4],
          fontFamily: typography.fontFamily.sans.join(', '),
          padding: spacing[8]
        }}>
          <h2 style={{ color: colors.error[600], fontSize: typography.fontSize.xl }}>
            Something went wrong loading the customer app
          </h2>
          <p style={{ color: colors.text.secondary, fontSize: typography.fontSize.base }}>
            {this.state.error?.message || 'Unknown error occurred'}
          </p>
          <button 
            onClick={() => window.location.reload()}
            style={{
              backgroundColor: colors.primary[500],
              color: 'white',
              padding: `${spacing[2]} ${spacing[4]}`,
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const App: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(true);

  const handleContinue = () => {
    setShowWelcome(false);
  };

  const loadingStyles: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: colors.background.secondary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: spacing[4],
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  const spinnerStyles: React.CSSProperties = {
    width: '48px',
    height: '48px',
    border: `4px solid ${colors.border.light}`,
    borderTop: `4px solid ${colors.primary[500]}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  };

  const loadingTextStyles: React.CSSProperties = {
    color: colors.text.secondary,
    fontSize: typography.fontSize.base,
  };

  if (showWelcome) {
    return <WelcomeScreen onContinue={handleContinue} />;
  }

  return (
    <>
      <Suspense
        fallback={
          <div style={loadingStyles}>
            <div style={spinnerStyles}></div>
            <p style={loadingTextStyles}>Loading customer management...</p>
          </div>
        }
      >
        <ErrorBoundary>
          <CustomerApp />
        </ErrorBoundary>
      </Suspense>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
};

export default App;