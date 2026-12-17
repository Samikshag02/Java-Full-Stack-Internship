import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import destinationData from "../data/destinations.json";
import "../styles/Favorites.css";

import goa from "../assets/goa.jpeg";
import manali from "../assets/manali.jpeg";
import jaipur from "../assets/jaipur.jpeg";
import kerala from "../assets/kerala.jpeg";
import kashmir from "../assets/kashmir.jpeg";
import agra from "../assets/agra.jpeg";

import "../styles/Home.css";
import "../styles/Destinations.css";

const images = {
  goa,
  manali,
  jaipur,
  kerala,
  kashmir,
  agra
};

function Destinations() {

  const [searchParams] = useSearchParams();
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites") || "[]");
    } catch {
      return [];
    }
  });

  const isFavorite = (id) => favorites.includes(String(id));

  const toggleFavorite = (id) => {
    const favoriteId = String(id);
    setFavorites((currentFavorites) => {
      const updatedFavorites = currentFavorites.includes(favoriteId)
        ? currentFavorites.filter((favorite) => favorite !== favoriteId)
        : [...currentFavorites, favoriteId];

      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      return updatedFavorites;
    });
  };

  const selectedId = searchParams.get("id");

  const selectedDestination = destinationData.find(
    (destination) => String(destination.id) === selectedId
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedId]);

  return (
    <>

      {/* Page Banner */}

      <section className="destination-banner">
        <h1>Explore Destinations</h1>
        <p>Discover the incredible beauty of India.</p>
      </section>

      {/* Selected Destination Details */}

      {selectedDestination ? (

        <section className="destination-details">

          <Link to="/destinations" className="back-link">
            ← Back to All Destinations
          </Link>

          <div className="details-container">

            <div className="details-image">
              <img
                src={images[selectedDestination.image]}
                alt={selectedDestination.name}
              />
            </div>

            <div className="details-content">

              <span className="category-badge">
                {selectedDestination.category}
              </span>

              <h2>{selectedDestination.name}</h2>

              <p className="location-text">
                📍 {selectedDestination.state}
              </p>

              <p>{selectedDestination.description}</p>

              <h3>Best Time to Visit</h3>

              <p>{selectedDestination.bestTime}</p>

              <h3>Popular Attractions</h3>

              <ul>
                {selectedDestination.attractions.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>

              <h3>Things to Do</h3>

              <ul>
                {selectedDestination.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
<button
  className={`save-favorite-btn ${
    isFavorite(selectedDestination.id) ? "saved" : ""
  }`}
  onClick={() => toggleFavorite(selectedDestination.id)}
  aria-pressed={isFavorite(selectedDestination.id)}
>
  {isFavorite(selectedDestination.id)
    ? "♥ Saved to Favorites"
    : "♡ Save to Favorites"}
</button>
            </div>

          </div>

        </section>

      ) : (

        /* All Destinations */

        <section className="destinations-section">

          <div className="section-heading">
            <h2>Discover Your Next Destination</h2>
            <p>
              Explore beaches, mountains, heritage and nature.
            </p>
          </div>

          <div className="destination-grid">

            {destinationData.map((destination) => (

              <article
                className="destination-card"
                key={destination.id}
              >

                <div className="destination-image">

                  <img
                    src={images[destination.image]}
                    alt={destination.name}
                  />

                </div>

                <div className="destination-content">

                  <span className="category-badge">
                    {destination.category}
                  </span>

                  <h3>{destination.name}</h3>

                  <p className="location-text">
                    📍 {destination.state}
                  </p>

                  <p>{destination.description}</p>

                  <Link
                    to={`/destinations?id=${destination.id}`}
                    className="primary-btn"
                  >
                    View Details
                  </Link>
<button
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
                </div>

              </article>

            ))}

          </div>

        </section>

      )}

    </>
  );
}

export default Destinations;