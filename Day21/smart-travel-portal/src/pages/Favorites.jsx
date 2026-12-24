import { useEffect } from "react";
import { Link } from "react-router-dom";

import EmptyState from "../components/EmptyState";
import useFavorites from "../hooks/useFavorites";

import destinations from "../data/destinations.json";
import destinationImages from "../data/destinationImages";

import "../styles/Home.css";
import "../styles/Favorites.css";

function Favorites() {

  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const savedDestinations = destinations.filter(
    (destination) => favorites.includes(destination.id)
  );

  return (
    <>

      <section className="favorites-banner">

        <h1>My Favorites</h1>

        <p>
          Keep your favourite travel destinations in one place.
        </p>

      </section>

      <section className="destinations-section">

        <div className="section-heading">

          <h2>Saved Destinations</h2>

          <p>
            {savedDestinations.length} destinations saved
          </p>

        </div>

        {savedDestinations.length === 0 ? (

          <EmptyState
            icon="♡"
            title="No Favorites Yet"
            message="Explore destinations and save the places you would love to visit."
            buttonText="Explore Destinations"
            buttonLink="/destinations"
          />

        ) : (

          <div className="destination-grid">

            {savedDestinations.map((destination) => (

              <article
                className="destination-card"
                key={destination.id}
              >

                <div className="destination-image">

                  <img
                    src={destinationImages[destination.image]}
                    alt={destination.name}
                  />

                </div>

                <div className="destination-content">

                  <span className="destination-state">
                    📍 {destination.state}
                  </span>

                  <h3>{destination.name}</h3>

                  <p>{destination.description}</p>

                  <div className="favorite-actions">

                    <Link
                      to={`/destinations/${destination.id}`}
                      className="primary-btn"
                    >
                      View Details
                    </Link>

                    <button
                      type="button"
                      className="remove-favorite"
                      onClick={() =>
                        toggleFavorite(destination.id)
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>

    </>
  );
}

export default Favorites;