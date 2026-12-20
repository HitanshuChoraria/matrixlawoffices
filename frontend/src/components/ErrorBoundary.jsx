import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Uncaught UI error:', error, errorInfo);
    }

    handleReload = () => {
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-boundary-screen">
                    <div className="error-boundary-card">
                        <span className="page-label">Matrix Law Offices</span>
                        <h1>Something went wrong</h1>
                        <p>
                            We encountered an unexpected display error. Please reload the page
                            or return to the homepage.
                        </p>
                        <div className="error-boundary-actions">
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => window.location.reload()}
                            >
                                Reload Page
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={this.handleReload}
                            >
                                Go to Home
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
