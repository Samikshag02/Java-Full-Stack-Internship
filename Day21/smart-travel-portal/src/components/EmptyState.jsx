import { Link } from "react-router-dom";
import "../styles/EmptyState.css";

function EmptyState({
  icon = "🔍",
  title = "No Results Found",
  message = "No information is currently available.",
  buttonText,
  buttonLink,
  onAction
}) {
  return (
    <div className="empty-state">

      <div className="empty-state-icon">
        {icon}
      </div>

      <h2>{title}</h2>

      <p>{message}</p>

      {buttonText && buttonLink && (
        <Link
          to={buttonLink}
          className="empty-state-button"
        >
          {buttonText}
        </Link>
      )}

      {buttonText && onAction && !buttonLink && (
        <button
          type="button"
          className="empty-state-button"
          onClick={onAction}
        >
          {buttonText}
        </button>
      )}

    </div>
  );
}

export default EmptyState;