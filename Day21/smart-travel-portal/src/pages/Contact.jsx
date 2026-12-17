import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import "../styles/Contact.css";

function Contact() {

  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: searchParams.get("package") || "",
    travelers: "1",
    travelDate: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleChange(event) {

    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {

    event.preventDefault();

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      phone: "",
      destination: "",
      travelers: "1",
      travelDate: "",
      message: ""
    });

  }

  return (
    <>

      <section className="contact-banner">

        <h1>Contact Us</h1>

        <p>
          Let us help you plan your next travel adventure.
        </p>

      </section>

      <section className="contact-section">

        <div className="contact-info">

          <h2>Plan Your Journey</h2>

          <p>
            Interested in exploring India?
            Complete the travel inquiry form with your
            preferred destination and travel requirements.
          </p>

          <div className="contact-info-card">

            <h3>🌍 Destination Inquiries</h3>

            <p>
              Discover destinations and explore
              suitable tour packages.
            </p>

          </div>

          <div className="contact-info-card">

            <h3>🎒 Travel Planning</h3>

            <p>
              Share your travel dates, group size
              and travel preferences.
            </p>

          </div>

          <div className="contact-info-card">

            <h3>💬 Custom Travel Requirements</h3>

            <p>
              Include any special requirements
              for your upcoming journey.
            </p>

          </div>

        </div>

        <div className="contact-form-card">

          <h2>Travel Inquiry Form</h2>

          {submitted && (

            <div className="inquiry-success" role="status">
              Your inquiry has been validated successfully!
              This is a demo application, so no message
              has been sent to a travel agent.
            </div>

          )}

          <form onSubmit={handleSubmit}>

            <div className="contact-form-grid">

              <div className="contact-form-group">

                <label htmlFor="name">Full Name</label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="phone">Phone Number</label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="destination">
                  Preferred Destination / Package
                </label>

                <input
                  id="destination"
                  type="text"
                  name="destination"
                  placeholder="Enter destination or tour package"
                  value={form.destination}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="travelers">Number of Travelers</label>

                <input
                  id="travelers"
                  type="number"
                  name="travelers"
                  min="1"
                  value={form.travelers}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="travelDate">Travel Date</label>

                <input
                  id="travelDate"
                  type="date"
                  name="travelDate"
                  min={today}
                  value={form.travelDate}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="contact-form-group full-width">

                <label htmlFor="message">Additional Requirements</label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your travel requirements..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

            <button type="submit" className="inquiry-btn">
              Submit Inquiry
            </button>

          </form>

        </div>

      </section>

    </>
  );
}

export default Contact;