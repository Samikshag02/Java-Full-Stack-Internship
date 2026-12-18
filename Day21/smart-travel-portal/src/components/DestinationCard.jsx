import { Link } from "react-router-dom";
import destinationImages from "../data/destinationImages";

import "../styles/Home.css";
import "../styles/Destinations.css";
import "../styles/Favorites.css";

function DestinationCard({
  destination,
  isFavorite,
  onToggleFavorite
}) {

  return (

    <article className="destination-card">

      <div className="destination-image">

        <img
          src={destinationImages[destination.image]}
          alt={destination.name}
          loading="lazy"
        />

      </div>

      <div className="destination-content">

        <span className="category-badge">
          {destination.category}
        </span>

        <p className="destination-state">
          📍 {destination.state}
        </p>

        <h3>{destination.name}</h3>

        <p>{destination.description}</p>

        <div className="destination-estimate">

          ₹{destination.price.toLocaleString("en-IN")}

          <span> / person</span>

        </div>

        <div className="destination-card-actions">

          <Link
            to={`/destinations?id=${destination.id}`}
            className="primary-btn"
          >
            View Details
          </Link>

          <button
            type="button"
            className={`save-favorite-btn ${
              isFavorite ? "saved" : ""
            }`}
            onClick={() => onToggleFavorite(destination.id)}
            aria-pressed={isFavorite}
          >

            {isFavorite
              ? "♥ Saved"
              : "♡ Save to Favorites"}

          </button>

        </div>

      </div>

    </article>

  );
}

export default DestinationCard;