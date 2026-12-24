import "../styles/LoadingState.css";

function LoadingState() {
  return (

    <div
      className="loading-state"
      role="status"
      aria-live="polite"
    >

      <div
        className="loading-spinner"
        aria-hidden="true"
      ></div>

      <h3>Loading...</h3>

      <p>Please wait a moment.</p>

    </div>

  );
}

export default LoadingState;