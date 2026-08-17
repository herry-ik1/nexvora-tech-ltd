import { Component } from 'react';
import PropTypes from 'prop-types';
import { FiRefreshCw } from 'react-icons/fi';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-navy-primary px-5 text-textPrimary">
          <section className="max-w-lg rounded-md border border-white/12 bg-navy-secondary p-7 text-center shadow-lift">
            <p className="eyebrow">Nexvora Tech LTD</p>
            <h1 className="mt-4 font-display text-3xl font-bold">Something went wrong.</h1>
            <p className="mt-4 text-sm leading-7 text-textSecondary">
              The page could not render correctly. Please reload the website and try again.
            </p>
            <button type="button" onClick={this.handleReload} className="accent-button mt-6">
              Reload page <FiRefreshCw aria-hidden="true" />
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ErrorBoundary;
