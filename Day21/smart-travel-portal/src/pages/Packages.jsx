import { useEffect } from "react";

import TourPackageCard from "../components/TourPackageCard";
import EmptyState from "../components/EmptyState";

import packages from "../data/packages.json";

import "../styles/Packages.css";

function Packages() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
            Browse sample itineraries and estimated prices per person.
          </p>

        </div>

        {packages.length > 0 ? (

          <div className="packages-grid">

            {packages.map((tour) => (

              <TourPackageCard
                key={tour.id}
                tour={tour}
              />

            ))}

          </div>

        ) : (

          <EmptyState
            icon="🧳"
            title="No Tour Packages Available"
            message="Explore our destinations while tour packages are unavailable."
            buttonText="Explore Destinations"
            buttonLink="/destinations"
          />

        )}

      </section>

    </>
  );
}

export default Packages;