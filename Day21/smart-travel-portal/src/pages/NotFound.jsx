import { Link } from "react-router-dom";

import "../styles/NavigationPages.css";

function NotFound() {

  return (

    <section className="not-found-page">

      <div className="not-found-content">

        <h1>404</h1>

        <h2>Oops! You've Lost Your Way</h2>

        <p>
          The page or destination you are looking for
          does not exist.
        </p>

        <div className="not-found-buttons">

          <Link to="/" className="primary-btn">

            Return to Home

          </Link>

          <Link
            to="/destinations"
            className="not-found-secondary"
          >

            Explore Destinations

          </Link>

        </div>

      </div>

    </section>

  );

}

export default NotFound;