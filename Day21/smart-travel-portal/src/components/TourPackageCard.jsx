import { Link } from "react-router-dom";

import destinationImages from "../data/destinationImages";

import "../styles/Packages.css";

function TourPackageCard({ tour }) {

  return (

    <article className="package-card">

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

          <span> / person (estimated)</span>

        </div>

        {/* Package Highlights */}

        {tour.highlights?.length > 0 && (

          <div className="package-highlights">

            <h4>Package Highlights</h4>

            <div className="highlight-tags">

              {tour.highlights.map((highlight) => (

                <span
                  className="highlight-tag"
                  key={highlight}
                >
                  {highlight}
                </span>

              ))}

            </div>

          </div>

        )}

        {/* Expandable Package Details */}

        <details className="package-details">

          <summary>View Package Details</summary>

          <h4>Package Includes</h4>

          <ul>

            {tour.includes.map((item) => (

              <li key={item}>{item}</li>

            ))}

          </ul>

          <p>
            <strong>Duration:</strong> {tour.duration}
          </p>

          {tour.itinerary?.length > 0 && (

            <div className="package-itinerary">

              <h4>Sample Day-wise Itinerary</h4>

              {tour.itinerary.map((activity, index) => (

                <div
                  className="itinerary-day"
                  key={`${tour.id}-${index}`}
                >

                  <span className="day-number">
                    Day {index + 1}
                  </span>

                  <p>{activity}</p>

                </div>

              ))}

            </div>

          )}

        </details>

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