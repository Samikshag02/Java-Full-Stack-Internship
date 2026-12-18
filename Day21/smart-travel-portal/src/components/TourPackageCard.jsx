import { Link } from "react-router-dom";
import destinationImages from "../data/destinationImages";

import "../styles/Packages.css";

function TourPackageCard({ tour }) {

  return (

    <article className="package-card">

      {/* Package Image */}

      <div className="package-image">

        <img
          src={destinationImages[tour.image]}
          alt={tour.destination}
          loading="lazy"
        />

        <span className="duration-badge">

          {tour.duration}

        </span>

      </div>

      {/* Package Information */}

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

        {/* Package Details */}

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

        {/* Inquiry Button */}

        <Link

          to={`/contact?package=${encodeURIComponent(tour.name)}`}

          className="package-inquiry-btn"

        >

          Inquire Now →

        </Link>

      </div>

    </article>

  );

}

export default TourPackageCard;