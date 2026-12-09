import React, { Component } from 'react';

class ErrorBoundary extends Component {
    state = { hasError: false };

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error) {
        console.error(error);
    }

    render() {
        if (this.state.hasError) {
            return React.createElement(
                'p',
                { className: 'flex-1 p-6 text-red-400' },
                'Something went wrong.'
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;