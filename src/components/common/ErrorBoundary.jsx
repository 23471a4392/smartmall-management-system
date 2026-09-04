import React from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('React ErrorBoundary Caught Error:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  handleReset = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#121212] text-[#F5F5F5] flex items-center justify-center p-6">
          <div className="max-w-xl w-full bg-[#1C1C1C] border border-[#383838] rounded-3xl p-8 shadow-2xl space-y-6 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-950/60 border border-amber-700/40 text-[#D4AF37] flex items-center justify-center">
              <AlertTriangle size={32} />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-black text-[#F5F5F5]">SmartMall System Recovery</h1>
              <p className="text-xs text-[#888888]">
                A client-side initialization issue occurred. We've captured the diagnostics below.
              </p>
            </div>

            {this.state.error && (
              <div className="text-left bg-[#121212] border border-[#2B2B2B] p-4 rounded-xl font-mono text-[11px] text-rose-400 overflow-auto max-h-48">
                <b>Error:</b> {this.state.error.toString()}
              </div>
            )}

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 font-bold text-xs transition flex items-center gap-1.5"
              >
                <RotateCcw size={14} />
                <span>Reload Page</span>
              </button>

              <button
                onClick={this.handleReset}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
              >
                <Home size={14} />
                <span>Clear Cache & Reset</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
