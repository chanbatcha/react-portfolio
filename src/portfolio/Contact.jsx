
function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-heading">
        <p>GET IN TOUCH</p>
        <h2>Contact <span>Me</span></h2>
        <p className="contact-description">
          Have an opportunity or project in mind?
          Let's connect!
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Talk</h3>

          <p>Email: chanbatcha567@gmail.com</p>

          <p>
            LinkedIn:
            <a href="https://linkedin.com/in/chanbatcha"
               target="_blank" rel="noreferrer">
              My LinkedIn
            </a>
          </p>

          <p>
            GitHub:
            <a href="https://github.com/chanbatcha"
               target="_blank" rel="noreferrer">
              My GitHub
            </a>
          </p>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
