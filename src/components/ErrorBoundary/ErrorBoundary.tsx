import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Logged Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const message = this.state.error?.message
        ? this.state.error.message
        : 'Something went wrong.';
      return (
        <>
          {this.props.fallback ?? <h2>{message}</h2>}
          <button onClick={() => this.setState({ hasError: false })} className="button">
            Reload
          </button>
        </>
      );
    }
    return this.props.children;
  }
}
