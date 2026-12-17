import packages from "../data/packages.json";
import { Link } from "react-router-dom";
import goa from "../assets/goa.jpeg";
import manali from "../assets/manali.jpeg";
import jaipur from "../assets/jaipur.jpeg";
import kerala from "../assets/kerala.jpeg";
import kashmir from "../assets/kashmir.jpeg";
import agra from "../assets/agra.jpeg";

import "../styles/Packages.css";

const images = {
  goa,
  manali,
  jaipur,
  kerala,
  kashmir,
  agra
};

function Packages() {
  return (
    <>

      <section className="packages-banner">
        <h1>Tour Packages</h1>
        <p>Discover unforgettable travel experiences across India.</p>
      </section>

      <section className="packages-section">

        <div className="section-heading">
          <h2>Explore Our Tour Packages</h2>
          <p>Browse sample itineraries and estimated prices per person.</p>
        </div>

        <div className="packages-grid">

          {packages.map((tour) => (

            <article className="package-card" key={tour.id}>

              <div className="package-image">

                <img
                  src={images[tour.image]}
                  alt={tour.destination}
                />

                <span className="duration-badge">
                  {tour.duration}
                </span>

              </div>

              <div className="package-content">

                <p className="package-location">
                  📍 {tour.destination}
                </p>

                <h3>{tour.name}</h3>

                <p className="package-description">
                  {tour.description}
                </p>

                <div className="package-price">
                  ₹{tour.price.toLocaleString("en-IN")}
                  <span> / person</span>
                </div>

                <details className="package-details">

                  <summary>View Package Details</summary>

                  <h4>Package Includes</h4>

                  <ul>

                    {tour.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}

                  </ul>

                  <p>Duration: {tour.duration}</p>

                </details>
<Link
  to={`/contact?package=${encodeURIComponent(tour.name)}`}
  className="package-inquiry-btn"
>
  Inquire Now →
</Link>
              </div>

            </article>

          ))}

        </div>

      </section>

    </>
  );
}

export default Packages;