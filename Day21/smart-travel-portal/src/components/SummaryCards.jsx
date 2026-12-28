import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function SummaryCards({
  totalDestinations,
  totalPackages,
  totalFavorites
}) {

  const summaries = [

    {
      id: 1,
      icon: "📍",
      count: totalDestinations,
      label: "Destinations",
      link: "/destinations"
    },

    {
      id: 2,
      icon: "🧳",
      count: totalPackages,
      label: "Tour Packages",
      link: "/packages"
    },

    {
      id: 3,
      icon: "❤️",
      count: totalFavorites,
      label: "Saved Favorites",
      link: "/favorites"
    }

  ];

  return (

    <section className="dashboard-summary">

      <div className="summary-grid">

        {summaries.map((item) => (

          <Link
            to={item.link}
            className="summary-card"
            key={item.id}
          >

            <div className="summary-icon">
              {item.icon}
            </div>

            <div className="summary-info">

              <h2>{item.count}</h2>

              <p>{item.label}</p>

            </div>

            <span className="summary-arrow">→</span>

          </Link>

        ))}

      </div>

    </section>

  );

}

export default SummaryCards;