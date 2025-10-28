import React from 'react';
import { Navigate } from 'react-router-dom';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // You can also log the error to an external service here
    console.error('Unhandled render error caught by ErrorBoundary:', error);
    console.error(info);
    this.setState({ info });
  }

  handleReload = () => {
    // Reset state and navigate to root
    this.setState({ hasError: false, error: null, info: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      const { error, info } = this.state;
      return (
        <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
          <div style={{ maxWidth: 900, margin: '48px auto', background: '#fff6f6', border: '1px solid #f5c2c7', borderRadius: 8, padding: 20 }}>
            <h2 style={{ marginTop: 0, color: '#7f1d1d' }}>Something went wrong while rendering the app</h2>
            <p style={{ color: '#92400e' }}>
              The application encountered an unexpected error. You can try reloading to return to the login screen
              or check the browser/devtools console for the full stack trace.
            </p>
            <div style={{ marginTop: 12 }}>
              <button onClick={this.handleReload} style={{ marginRight: 8, padding: '8px 12px', borderRadius: 6, border: 'none', background: '#4f46e5', color: 'white' }}>
                Reload App
              </button>
              <button onClick={() => { console.error('Error details:', error, info); }} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', background: 'white' }}>
                Log details
              </button>
            </div>

            <details style={{ marginTop: 16, whiteSpace: 'pre-wrap', background: '#fff', padding: 12, borderRadius: 6 }}>
              <summary style={{ cursor: 'pointer' }}>Show error details</summary>
              <strong>Error:</strong>
              <div>{error?.toString()}</div>
              <strong>Info:</strong>
              <div>{info?.componentStack}</div>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
