import { useEffect, useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";

import DestinationList from "../components/DestinationList";
import DestinationFilters from "../components/DestinationFilters";
import EmptyState from "../components/EmptyState";

import destinationData from "../data/destinations.json";
import useFavorites from "../hooks/useFavorites";

import "../styles/Home.css";
import "../styles/Destinations.css";
import "../styles/Favorites.css";

function Destinations() {

  const { toggleFavorite, isFavorite } = useFavorites();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("All");

  const [searchParams] = useSearchParams();

  const selectedId = searchParams.get("id");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedId]);

  // Search and filter destinations

  const filteredDestinations = destinationData.filter(
    (destination) => {

      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        destination.name.toLowerCase().includes(searchText) ||
        destination.state.toLowerCase().includes(searchText);

      const matchesCategory =
        category === "All" ||
        destination.category === category;

      const matchesBudget =
        budget === "All" ||
        destination.price <= Number(budget);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBudget
      );
    }
  );

  // Reset all filters

  function resetFilters() {

    setSearch("");
    setCategory("All");
    setBudget("All");

  }

  // Redirect old destination URLs to dynamic routes

  if (selectedId) {
    return (
      <Navigate
        to={`/destinations/${encodeURIComponent(selectedId)}`}
        replace
      />
    );
  }

  return (
    <>

      <section className="destination-banner">

        <h1>Explore Destinations</h1>

        <p>
          Discover the incredible beauty of India.
        </p>

      </section>

      <section className="destinations-section">

        <div className="section-heading">

          <h2>Discover Your Next Destination</h2>

          <p>
            Find your perfect destination based on
            your interests and budget.
          </p>

        </div>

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

        {filteredDestinations.length > 0 ? (

          <DestinationList
            destinations={filteredDestinations}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />

        ) : (

          <EmptyState
            icon="🔍"
            title="No Destinations Found"
            message="No destinations match your search or filters. Try changing your preferences."
            buttonText="Clear All Filters"
            onAction={resetFilters}
          />

        )}

      </section>

    </>
  );
}

export default Destinations;