import { Link } from "react-router-dom";

import SummaryCards from "../components/SummaryCards";
import CategoryCard from "../components/CategoryCard";
import DestinationCard from "../components/DestinationCard";
import TourPackageCard from "../components/TourPackageCard";

import useFavorites from "../hooks/useFavorites";

import destinations from "../data/destinations.json";
import packages from "../data/packages.json";
import destinationImages from "../data/destinationImages";

import hero from "../assets/hero.jpg";

import "../styles/Home.css";
import "../styles/Dashboard.css";

function Home() {

  const {
    favorites,
    toggleFavorite,
    isFavorite
  } = useFavorites();

  // Featured destinations and packages

  const featuredDestinations = destinations.slice(0, 6);

  const featuredPackages = packages.slice(0, 3);

  // Generate unique categories from JSON data

  const categories = [
    ...new Set(
      destinations.map(
        (destination) => destination.category
      )
    )
  ];

  // Count saved destinations

  const totalFavorites = destinations.filter(
    (destination) => favorites.includes(destination.id)
  ).length;

  return (
    <>

      {/* Hero Section */}

      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(
            rgba(0, 0, 0, 0.45),
            rgba(0, 0, 0, 0.55)
          ), url(${hero})`
        }}
      >

        <div className="hero-content">

          <span className="hero-tag">
            YOUR NEXT ADVENTURE STARTS HERE
          </span>

          <h1>
            Discover the Beauty of
            <span> Incredible India</span>
          </h1>

          <p>
            Explore breathtaking landscapes,
            historic monuments, peaceful beaches
            and unforgettable travel experiences.
          </p>

          <div className="hero-buttons">

            <Link
              to="/destinations"
              className="primary-btn"
            >
              Explore Destinations
            </Link>

            <Link
              to="/packages"
              className="secondary-btn"
            >
              View Tour Packages
            </Link>

          </div>

        </div>

      </section>

      {/* Dynamic Dashboard Summary */}

      <SummaryCards

        totalDestinations={destinations.length}

        totalPackages={packages.length}

        totalFavorites={totalFavorites}

      />

      {/* Explore by Category */}

      <section className="categories-section">

        <div className="section-heading">

          <h2>Explore by Category</h2>

          <p>
            Discover destinations that match
            your travel interests.
          </p>

        </div>

        <div className="category-grid">

          {categories.map((category) => {

            const categoryDestinations =
              destinations.filter(
                (destination) =>
                  destination.category === category
              );

            const firstDestination =
              categoryDestinations[0];

            return (

              <CategoryCard

                key={category}

                category={category}

                image={
                  destinationImages[
                    firstDestination.image
                  ]
                }

                destinationCount={
                  categoryDestinations.length
                }

              />

            );

          })}

        </div>

      </section>

      {/* Featured Destinations */}

      <section className="destinations-section">

        <div className="section-heading">

          <h2>Featured Destinations</h2>

          <p>
            Discover some of India's most
            beautiful places.
          </p>

        </div>

        <div className="destination-grid">

          {featuredDestinations.map((destination) => (

            <DestinationCard

              key={destination.id}

              destination={destination}

              isFavorite={isFavorite(destination.id)}

              onToggleFavorite={toggleFavorite}

            />

          ))}

        </div>

        <div className="view-all">

          <Link
            to="/destinations"
            className="primary-btn"
          >
            View All Destinations
          </Link>

        </div>

      </section>

      {/* Popular Tour Packages */}

      <section className="home-packages-section">

        <div className="section-heading">

          <h2>Popular Tour Packages</h2>

          <p>
            Explore featured travel packages
            and discover your next adventure.
          </p>

        </div>

        <div className="packages-grid">

          {featuredPackages.map((tour) => (

            <TourPackageCard
              key={tour.id}
              tour={tour}
            />

          ))}

        </div>

        <div className="view-all">

          <Link
            to="/packages"
            className="primary-btn"
          >
            View All Tour Packages
          </Link>

        </div>

      </section>

      {/* Features Section */}

      <section className="features-section">

        <div className="section-heading">

          <h2>Why Explore India?</h2>

          <p>
            Plan your next adventure with confidence.
          </p>

        </div>

        <div className="features-grid">

          <div className="feature-card">

            <span>🌍</span>

            <h3>Diverse Destinations</h3>

            <p>
              Explore mountains, beaches, heritage
              sites and beautiful landscapes.
            </p>

          </div>

          <div className="feature-card">

            <span>🎒</span>

            <h3>Tour Packages</h3>

            <p>
              Browse travel packages based on
              your interests and preferences.
            </p>

          </div>

          <div className="feature-card">

            <span>❤️</span>

            <h3>Save Favorites</h3>

            <p>
              Keep your favourite destinations
              together for future travel planning.
            </p>

          </div>

          <div className="feature-card">

            <span>💬</span>

            <h3>Travel Inquiries</h3>

            <p>
              Enter your travel requirements
              through our inquiry form.
            </p>

          </div>

        </div>

      </section>

      {/* Promotional Call to Action */}

      <section className="travel-cta">

        <h2>Ready for Your Next Adventure?</h2>

        <p>
          Start planning your journey and explore
          incredible destinations across India.
        </p>

        <Link
          to="/contact"
          className="cta-button"
        >
          Plan Your Trip →
        </Link>

      </section>

    </>
  );

}

export default Home;