const FallbackComponent = ({ error, resetError }) => {
  return (
    <div className="error-fallback">
      <div className="error-card">
        <div className="error-icon">⚠️</div>
        <h2>Oops! Something went wrong</h2>
        <p className="error-message">{error?.message || 'An unexpected error occurred.'}</p>
        <button className="primary-btn" onClick={resetError}>
          Try Again
        </button>
      </div>
    </div>
  );
};

export default FallbackComponent;