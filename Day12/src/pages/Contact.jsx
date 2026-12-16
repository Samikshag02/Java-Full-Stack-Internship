import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="page">
      <div className="contact-card">
        <h1>Contact Us</h1>

        <p>Have a question? Share your query below.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="5"
            placeholder="Enter your message"
            required
          />

          <button type="submit" className="btn">
            Submit Message
          </button>

          {submitted && (
            <p className="success">
              Form submitted successfully! This is a demo.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Contact;