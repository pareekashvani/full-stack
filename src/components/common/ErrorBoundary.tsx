import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
    };

    public static getDerivedStateFromError(_: Error): State {
        return { hasError: true };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="flex items-center justify-center min-h-[400px] w-full bg-bg-dark text-text-primary">
                    <div className="text-center p-8 bg-bg-card rounded-xl border border-white/5 shadow-lg">
                        <h2 className="text-2xl font-bold mb-4 opacity-80">Something went wrong</h2>
                        <p className="text-text-secondary mb-6">We apologize for the inconvenience. Please try refreshing the page.</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-6 py-2.5 bg-accent-purple text-white rounded-lg hover:bg-accent-purple/80 transition-colors"
                        >
                            Refresh Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
