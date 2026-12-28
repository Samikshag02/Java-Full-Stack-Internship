import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function CategoryCard({
  category,
  image,
  destinationCount
}) {

  return (

    <Link

      to={`/destinations?category=${encodeURIComponent(
        category
      )}`}

      className="category-card"

      style={{
        backgroundImage: `linear-gradient(
          rgba(0, 0, 0, 0.15),
          rgba(0, 0, 0, 0.75)
        ), url(${image})`
      }}

    >

      <div className="category-card-content">

        <h3>{category}</h3>

        <p>
          {destinationCount}{" "}
          {destinationCount === 1
            ? "Destination"
            : "Destinations"}
        </p>

        <span>Explore →</span>

      </div>

    </Link>

  );

}

export default CategoryCard;