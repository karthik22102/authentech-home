import React from "react";

const Contact = () => {
  return (
    <div>
      <section id="contactPage">
        <h1>Contact Us</h1>
        <p>
          If you have any questions, suggestions, or feedback, feel free to
          reach out to us.
        </p>

        <form id="contactForm">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="6" required></textarea>
          <button type="submit" class="button">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
