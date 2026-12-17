import { Link } from "react-router-dom";
import "../styles/Home.css";

import hero from "../assets/hero.jpg";
import goa from "../assets/goa.jpeg";
import manali from "../assets/manali.jpeg";
import jaipur from "../assets/jaipur.jpeg";
import kerala from "../assets/kerala.jpeg";
import kashmir from "../assets/kashmir.jpeg";
import agra from "../assets/agra.jpeg";

const destinations = [
  {
    id: 1,
    name: "Goa",
    state: "Goa",
    description: "Beautiful beaches and vibrant nightlife.",
    image: goa
  },
  {
    id: 2,
    name: "Manali",
    state: "Himachal Pradesh",
    description: "Snow-covered mountains and exciting adventures.",
    image: manali
  },
  {
    id: 3,
    name: "Jaipur",
    state: "Rajasthan",
    description: "Royal palaces, forts and colourful traditions.",
    image: jaipur
  },
  {
    id: 4,
    name: "Munnar",
    state: "Kerala",
    description: "Peaceful hills and beautiful tea plantations.",
    image: kerala
  },
  {
    id: 5,
    name: "Kashmir",
    state: "Jammu and Kashmir",
    description: "Breathtaking valleys, lakes and mountains.",
    image: kashmir
  },
  {
    id: 6,
    name: "Agra",
    state: "Uttar Pradesh",
    description: "Discover the magnificent Taj Mahal.",
    image: agra
  }
];

function Home() {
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
            Explore breathtaking landscapes, historic monuments,
            peaceful beaches and unforgettable travel experiences.
          </p>

          <div className="hero-buttons">

            <Link to="/destinations" className="primary-btn">
              Explore Destinations
            </Link>

            <Link to="/packages" className="secondary-btn">
              View Tour Packages
            </Link>

          </div>

        </div>
      </section>

      {/* Popular Destinations */}

      <section className="destinations-section">

        <div className="section-heading">
          <h2>Popular Destinations</h2>

          <p>
            Discover some of India's most beautiful places.
          </p>
        </div>

        <div className="destination-grid">

          {destinations.map((destination) => (

            <article
              className="destination-card"
              key={destination.id}
            >

              <div className="destination-image">
                <img
                  src={destination.image}
                  alt={destination.name}
                />
              </div>

              <div className="destination-content">

                <span className="destination-state">
                  📍 {destination.state}
                </span>

                <h3>{destination.name}</h3>

                <p>{destination.description}</p>

               <Link
  to={`/destinations?id=${destination.id}`}
  className="explore-link"
>
  Explore Destination →
</Link>

              </div>

            </article>

          ))}

        </div>

        <div className="view-all">
          <Link to="/destinations" className="primary-btn">
            View All Destinations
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
              Explore mountains, beaches, heritage sites
              and beautiful landscapes.
            </p>
          </div>

          <div className="feature-card">
            <span>🎒</span>
            <h3>Tour Packages</h3>
            <p>
              Browse travel packages based on your
              interests and preferences.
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
              Submit your travel questions through
              our inquiry form.
            </p>
          </div>

        </div>

      </section>

      {/* Call to Action */}

      <section className="travel-cta">

        <h2>Ready for Your Next Adventure?</h2>

        <p>
          Start exploring incredible destinations across India.
        </p>

        <Link to="/destinations" className="cta-button">
          Start Exploring
        </Link>

      </section>

    </>
  );
}

export default Home;