import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import "../styles/Contact.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  travelers: "1",
  travelDate: "",
  message: ""
};

function Contact() {

  const [searchParams] = useSearchParams();

  // Form State

  const [form, setForm] = useState({
    ...initialForm,
    destination: searchParams.get("package") || ""
  });

  // Validation State

  const [errors, setErrors] = useState({});

  // Submission State

  const [submitted, setSubmitted] = useState(false);

  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Handle Input Changes

  function handleChange(event) {

    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));

    setSubmitted(false);
  }

  // Form Validation

  function validateForm() {

    const newErrors = {};

    // Name Validation

    if (!form.name.trim()) {

      newErrors.name = "Full name is required.";

    } else if (form.name.trim().length < 2) {

      newErrors.name =
        "Name must contain at least 2 characters.";

    }

    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.email.trim()) {

      newErrors.email = "Email address is required.";

    } else if (!emailPattern.test(form.email.trim())) {

      newErrors.email =
        "Please enter a valid email address.";

    }

    // Phone Validation

    if (!form.phone.trim()) {

      newErrors.phone = "Phone number is required.";

    } else if (!/^[0-9]{10}$/.test(form.phone.trim())) {

      newErrors.phone =
        "Please enter a valid 10-digit phone number.";

    }

    // Destination Validation

    if (!form.destination.trim()) {

      newErrors.destination =
        "Please enter your preferred destination.";

    }

    // Number of Travelers Validation

    if (!form.travelers) {

      newErrors.travelers =
        "Number of travelers is required.";

    } else if (
      Number(form.travelers) < 1 ||
      !Number.isInteger(Number(form.travelers))
    ) {

      newErrors.travelers =
        "Enter a whole number of at least one traveler.";

    }

    // Travel Date Validation

    if (!form.travelDate) {

      newErrors.travelDate =
        "Please select your travel date.";

    } else if (form.travelDate < today) {

      newErrors.travelDate =
        "Travel date cannot be in the past.";

    }

    // Message Validation

    if (!form.message.trim()) {

      newErrors.message =
        "Please enter your travel requirements.";

    }

    return newErrors;
  }

  // Handle Form Submission

  function handleSubmit(event) {

    event.preventDefault();

    setSubmitted(false);

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {

      return;

    }

    // Successful Frontend Submission

    setSubmitted(true);

    setForm({ ...initialForm });

    setErrors({});
  }

  // Error Message Component

  function renderError(field) {

    return errors[field] ? (

      <span className="field-error" role="alert">

        {errors[field]}

      </span>

    ) : null;
  }

  return (

    <>

      {/* Contact Banner */}

      <section className="contact-banner">

        <h1>Contact Us</h1>

        <p>
          Let us help you plan your next travel adventure.
        </p>

      </section>

      <section className="contact-section">

        {/* Contact Information */}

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

        {/* Inquiry Form */}

        <div className="contact-form-card">

          <h2>Travel Inquiry Form</h2>

          {/* Success Message */}

          {submitted && (

            <div className="inquiry-success" role="status">

              <strong>✓ Inquiry submitted successfully!</strong>

              <p>
                Your form has passed validation.
                This is a frontend demonstration.
                No message has been sent to a travel agent.
              </p>

            </div>

          )}

          <form onSubmit={handleSubmit} noValidate>

            <div className="contact-form-grid">

              {/* Full Name */}

              <div className="contact-form-group">

                <label htmlFor="name">
                  Full Name *
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  className={errors.name ? "invalid-input" : ""}
                  aria-invalid={Boolean(errors.name)}
                  required
                />

                {renderError("name")}

              </div>

              {/* Email Address */}

              <div className="contact-form-group">

                <label htmlFor="email">
                  Email Address *
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  className={errors.email ? "invalid-input" : ""}
                  aria-invalid={Boolean(errors.email)}
                  required
                />

                {renderError("email")}

              </div>

              {/* Phone Number */}

              <div className="contact-form-group">

                <label htmlFor="phone">
                  Phone Number *
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  maxLength="10"
                  placeholder="Enter 10-digit phone number"
                  value={form.phone}
                  onChange={handleChange}
                  className={errors.phone ? "invalid-input" : ""}
                  aria-invalid={Boolean(errors.phone)}
                  required
                />

                {renderError("phone")}

              </div>

              {/* Destination */}

              <div className="contact-form-group">

                <label htmlFor="destination">
                  Preferred Destination / Package *
                </label>

                <input
                  id="destination"
                  type="text"
                  name="destination"
                  placeholder="Enter destination or package"
                  value={form.destination}
                  onChange={handleChange}
                  className={
                    errors.destination ? "invalid-input" : ""
                  }
                  aria-invalid={Boolean(errors.destination)}
                  required
                />

                {renderError("destination")}

              </div>

              {/* Travel Date */}

              <div className="contact-form-group">

                <label htmlFor="travelDate">
                  Travel Date *
                </label>

                <input
                  id="travelDate"
                  type="date"
                  name="travelDate"
                  min={today}
                  value={form.travelDate}
                  onChange={handleChange}
                  className={
                    errors.travelDate ? "invalid-input" : ""
                  }
                  aria-invalid={Boolean(errors.travelDate)}
                  required
                />

                {renderError("travelDate")}

              </div>

              {/* Travelers */}

              <div className="contact-form-group">

                <label htmlFor="travelers">
                  Number of Travelers *
                </label>

                <input
                  id="travelers"
                  type="number"
                  name="travelers"
                  min="1"
                  value={form.travelers}
                  onChange={handleChange}
                  className={
                    errors.travelers ? "invalid-input" : ""
                  }
                  aria-invalid={Boolean(errors.travelers)}
                  required
                />

                {renderError("travelers")}

              </div>

              {/* Message */}

              <div className="contact-form-group full-width">

                <label htmlFor="message">
                  Additional Requirements *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your travel requirements..."
                  value={form.message}
                  onChange={handleChange}
                  className={errors.message ? "invalid-input" : ""}
                  aria-invalid={Boolean(errors.message)}
                  required
                />

                {renderError("message")}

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