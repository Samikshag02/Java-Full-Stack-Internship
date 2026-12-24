import { useEffect, useState } from "react";

import TourPackageCard from "../components/TourPackageCard";
import PackageFilters from "../components/PackageFilters";
import EmptyState from "../components/EmptyState";

import packages from "../data/packages.json";

import "../styles/Packages.css";

function Packages() {

  // State Management

  const [budget, setBudget] = useState("All");

  const [duration, setDuration] = useState("All");

  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter Packages

  const filteredPackages = packages.filter((tour) => {

    // Convert "4 Days / 3 Nights" into 4

    const days = parseInt(tour.duration, 10);

    // Budget Filter

    const matchesBudget =
      budget === "All" ||
      (budget === "10000"
        ? tour.price < 10000
        : tour.price <= Number(budget));

    // Duration Filter

    const matchesDuration =

      duration === "All" ||

      (duration === "short" &&
        days >= 3 && days <= 4) ||

      (duration === "medium" &&
        days >= 5 && days <= 6) ||

      (duration === "long" &&
        days >= 7);

    return matchesBudget && matchesDuration;

  });

  // Sort Packages

  const sortedPackages = [...filteredPackages];

  if (sortBy === "low-high") {

    sortedPackages.sort(
      (a, b) => a.price - b.price
    );

  } else if (sortBy === "high-low") {

    sortedPackages.sort(
      (a, b) => b.price - a.price
    );

  }

  // Reset Filters

  function resetFilters() {

    setBudget("All");

    setDuration("All");

    setSortBy("default");

  }

  return (
    <>

      <section className="packages-banner">

        <h1>Tour Packages</h1>

        <p>
          Discover unforgettable travel experiences across India.
        </p>

      </section>

      <section className="packages-section">

        <div className="section-heading">

          <h2>Explore Our Tour Packages</h2>

          <p>
            Find the perfect tour package based on
            your budget and travel duration.
          </p>

        </div>

        {/* Package Filters */}

        <PackageFilters

          budget={budget}
          setBudget={setBudget}

          duration={duration}
          setDuration={setDuration}

          sortBy={sortBy}
          setSortBy={setSortBy}

          resetFilters={resetFilters}

          resultCount={sortedPackages.length}

        />

        {/* Dynamic Package Cards */}

        {sortedPackages.length > 0 ? (

          <div className="packages-grid">

            {sortedPackages.map((tour) => (

              <TourPackageCard
                key={tour.id}
                tour={tour}
              />

            ))}

          </div>

        ) : (

          <EmptyState

            icon="🧳"

            title="No Tour Packages Found"

            message="No packages match your selected budget or duration. Try changing your filters."

            buttonText="Reset Filters"

            onAction={resetFilters}

          />

        )}

      </section>

    </>
  );
}

export default Packages;