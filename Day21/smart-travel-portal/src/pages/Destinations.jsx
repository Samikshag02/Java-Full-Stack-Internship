import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import DestinationList from "../components/DestinationList";
import DestinationFilters from "../components/DestinationFilters";

import destinationData from "../data/destinations.json";
import destinationImages from "../data/destinationImages";

import useFavorites from "../hooks/useFavorites";

import "../styles/Home.css";
import "../styles/Destinations.css";
import "../styles/Favorites.css";

function Destinations() {

  const { toggleFavorite, isFavorite } = useFavorites();

  // State Management

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("All");

  // Individual Destination

  const [searchParams] = useSearchParams();

  const selectedId = searchParams.get("id");

  const selectedDestination = destinationData.find(
    (destination) =>
      String(destination.id) === selectedId
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedId]);

  // Search and Filter Logic

  const filteredDestinations = destinationData.filter(
    (destination) => {

      const searchText = search.toLowerCase().trim();

      // Search by destination name or location

      const matchesSearch =
        destination.name.toLowerCase().includes(searchText) ||
        destination.state.toLowerCase().includes(searchText);

      // Filter by category

      const matchesCategory =
        category === "All" ||
        destination.category === category;

      // Filter by maximum budget

      const matchesBudget =
        budget === "All" ||
        destination.price <= Number(budget);

      // Combine all conditions

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBudget
      );

    }
  );

  // Reset Filters

  function resetFilters() {

    setSearch("");
    setCategory("All");
    setBudget("All");

  }

  return (

    <>

      {/* Page Banner */}

      <section className="destination-banner">

        <h1>Explore Destinations</h1>

        <p>
          Discover the incredible beauty of India.
        </p>

      </section>

      {selectedDestination ? (

        /* Individual Destination Details */

        <section className="destination-details">

          <Link
            to="/destinations"
            className="back-link"
          >

            ← Back to All Destinations

          </Link>

          <div className="details-container">

            <div className="details-image">

              <img

                src={
                  destinationImages[selectedDestination.image]
                }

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

              <div className="destination-estimate">

                ₹{selectedDestination.price.toLocaleString("en-IN")}

                <span> / person (estimated)</span>

              </div>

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

              <div className="destination-card-actions">

                <button

                  type="button"

                  className={`save-favorite-btn ${
                    isFavorite(selectedDestination.id)
                      ? "saved"
                      : ""
                  }`}

                  onClick={() =>
                    toggleFavorite(selectedDestination.id)
                  }

                  aria-pressed={
                    isFavorite(selectedDestination.id)
                  }

                >

                  {isFavorite(selectedDestination.id)

                    ? "♥ Saved to Favorites"

                    : "♡ Save to Favorites"}

                </button>

                <Link

                  to={`/contact?package=${encodeURIComponent(
                    selectedDestination.name
                  )}`}

                  className="primary-btn"

                >

                  Inquire Now

                </Link>

              </div>

            </div>

          </div>

        </section>

      ) : (

        /* Destination Listing Page */

        <section className="destinations-section">

          <div className="section-heading">

            <h2>Discover Your Next Destination</h2>

            <p>
              Find your perfect destination based on
              your interests and budget.
            </p>

          </div>

          {/* Search and Filter Component */}

          <DestinationFilters

            search={search}

            setSearch={setSearch}

            category={category}

            setCategory={setCategory}

            budget={budget}

            setBudget={setBudget}

            resultCount={filteredDestinations.length}

            resetFilters={resetFilters}

          />

          {/* Conditional Rendering */}

          {filteredDestinations.length > 0 ? (

            <DestinationList

              destinations={filteredDestinations}

              isFavorite={isFavorite}

              onToggleFavorite={toggleFavorite}

            />

          ) : (

            <div className="no-destinations">

              <div style={{ fontSize: "55px" }}>

                🔍

              </div>

              <h2>No Destinations Found</h2>

              <p>

                No destinations match your search or filters.
                Try changing your preferences.

              </p>

              <button

                type="button"

                className="reset-filter-btn"

                onClick={resetFilters}

              >

                Clear All Filters

              </button>

            </div>

          )}

        </section>

      )}

    </>

  );

}

export default Destinations;