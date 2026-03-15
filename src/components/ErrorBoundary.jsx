import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: '',
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error: error?.message || 'Unexpected runtime error.',
    };
  }

  componentDidCatch(error) {
    console.error('Portfolio runtime error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-100">
          <div className="w-full max-w-2xl rounded-[2rem] border border-rose-400/20 bg-rose-400/10 p-8 backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-200">
              Runtime error
            </p>
            <h1 className="mt-4 text-3xl font-semibold text-white">
              The portfolio could not render.
            </h1>
            <p className="mt-4 text-base leading-7 text-rose-100">
              {this.state.error}
            </p>
            <p className="mt-6 text-sm leading-7 text-slate-300">
              Open the browser console for more details. The app now shows this state instead of a blank screen.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}