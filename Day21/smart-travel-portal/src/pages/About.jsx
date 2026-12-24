import { Link } from "react-router-dom";

import "../styles/NavigationPages.css";

function About() {

  return (

    <>

      <section className="about-banner">

        <h1>About Explore India</h1>

        <p>
          Discover the diversity, culture and beauty of India.
        </p>

      </section>

      <section className="about-section">

        <div className="about-introduction">

          <h2>Who We Are</h2>

          <p>
            Explore India is a Smart Travel and Tourism Portal
            developed to help users discover beautiful Indian
            destinations, explore tour packages and plan their
            upcoming journeys.
          </p>

          <h2>Our Objective</h2>

          <p>
            Our objective is to provide a simple, interactive
            and user-friendly travel planning experience
            through a responsive React application.
          </p>

        </div>

        <div className="about-features">

          <article className="about-card">

            <span>🌍</span>

            <h3>Explore Destinations</h3>

            <p>
              Discover beaches, mountains, heritage sites
              and beautiful natural landscapes.
            </p>

          </article>

          <article className="about-card">

            <span>🎒</span>

            <h3>Tour Packages</h3>

            <p>
              Browse sample travel packages with estimated
              prices, durations and inclusions.
            </p>

          </article>

          <article className="about-card">

            <span>❤️</span>

            <h3>Personal Favorites</h3>

            <p>
              Save your favorite destinations and access
              them whenever you return.
            </p>

          </article>

          <article className="about-card">

            <span>💬</span>

            <h3>Travel Inquiries</h3>

            <p>
              Use our interactive demo inquiry form to
              enter your travel preferences.
            </p>

          </article>

        </div>

        <div className="about-project">

          <h2>About This Project</h2>

          <p>
            Developed as part of the Technosignia
            Java Full Stack Development Internship 2026.
          </p>

          <p>
            Technologies: React.js, JavaScript,
            HTML, CSS, Vite and React Router.
          </p>

          <p>
            Developed by Samiksha Vinod Gaikwad.
          </p>

          <p>
            This is a frontend demonstration and does not
            provide actual travel bookings.
          </p>

          <Link to="/destinations" className="primary-btn">

            Explore Destinations

          </Link>

        </div>

      </section>

    </>

  );

}

export default About;