import { Link, useParams } from "react-router-dom";

import destinationData from "../data/destinations.json";
import destinationImages from "../data/destinationImages";

import useFavorites from "../hooks/useFavorites";
import NotFound from "./NotFound";

import "../styles/Home.css";
import "../styles/Destinations.css";
import "../styles/Favorites.css";

function DestinationDetails() {

  const { id } = useParams();

  const { toggleFavorite, isFavorite } = useFavorites();

  const destination = destinationData.find(
    (item) => String(item.id) === id
  );

  // Invalid Destination ID

  if (!destination) {
    return <NotFound />;
  }

  return (

    <>

      <section className="destination-banner">

        <h1>Discover {destination.name}</h1>

        <p>Explore your next travel adventure.</p>

      </section>

      <section className="destination-details">

        <Link to="/destinations" className="back-link">

          ← Back to All Destinations

        </Link>

        <div className="details-container">

          <div className="details-image">

            <img
              src={destinationImages[destination.image]}
              alt={destination.name}
            />

          </div>

          <div className="details-content">

            <span className="category-badge">

              {destination.category}

            </span>

            <h2>{destination.name}</h2>

            <p className="location-text">

              📍 {destination.state}

            </p>

            <p>{destination.description}</p>

            <div className="destination-estimate">

              ₹{destination.price.toLocaleString("en-IN")}

              <span> / person (estimated)</span>

            </div>

            <h3>Best Time to Visit</h3>

            <p>{destination.bestTime}</p>

            <h3>Popular Attractions</h3>

            <ul>

              {destination.attractions.map((place) => (

                <li key={place}>{place}</li>

              ))}

            </ul>

            <h3>Things to Do</h3>

            <ul>

              {destination.activities.map((activity) => (

                <li key={activity}>{activity}</li>

              ))}

            </ul>

            {destination.travelInfo && (
  <section className="travel-info-section">

    <h3>How to Reach {destination.name}</h3>

    <div className="travel-info-card">
      <span className="travel-icon">✈️</span>

      <div>
        <h4>By Air</h4>
        <p>{destination.travelInfo.air}</p>
      </div>
    </div>

    <div className="travel-info-card">
      <span className="travel-icon">🚆</span>

      <div>
        <h4>By Train</h4>
        <p>{destination.travelInfo.train}</p>
      </div>
    </div>

    <div className="travel-info-card">
      <span className="travel-icon">🚌</span>

      <div>
        <h4>By Road</h4>
        <p>{destination.travelInfo.road}</p>
      </div>
    </div>

  </section>
)}

            <div className="destination-card-actions">

              <button
                type="button"
                className={`save-favorite-btn ${
                  isFavorite(destination.id) ? "saved" : ""
                }`}
                onClick={() => toggleFavorite(destination.id)}
                aria-pressed={isFavorite(destination.id)}
              >

                {isFavorite(destination.id)

                  ? "♥ Saved to Favorites"

                  : "♡ Save to Favorites"}

              </button>

              <Link
                to={`/contact?package=${encodeURIComponent(
                  destination.name
                )}`}
                className="primary-btn"
              >

                Inquire Now

              </Link>

            </div>

          </div>

        </div>

      </section>

    </>

  );

}

export default DestinationDetails;