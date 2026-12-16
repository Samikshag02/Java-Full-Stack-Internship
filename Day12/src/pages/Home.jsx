import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Welcome to Student Management Portal</h1>

        <p>
          Access student information and academic records
          through a single platform.
        </p>

        <Link to="/students" className="btn">
          Explore Students
        </Link>
      </section>

      <div className="card-grid">
        <div className="card">
          <h2>Student Records</h2>
          <p>View student information and academic details.</p>
          <Link to="/students" className="btn">
            View Students
          </Link>
        </div>

        <div className="card">
          <h2>About Us</h2>
          <p>Learn about the Student Management Portal.</p>
          <Link to="/about" className="btn">
            Learn More
          </Link>
        </div>

        <div className="card">
          <h2>Contact Us</h2>
          <p>Send your queries and feedback.</p>
          <Link to="/contact" className="btn">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;