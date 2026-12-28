function ErrorMessage({ text, onRetry }) {
  return (
    <p className="error" role="alert">
      {text}{" "}
      <button type="button" className="link-button" onClick={onRetry}>
        Try again
      </button>
    </p>
  );
}

export default ErrorMessage;
