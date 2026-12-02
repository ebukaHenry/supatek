
const businessEmail = 'supartechsales@gmail.com'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-content">
          <p className="section-eyebrow">
            LET'S DO BUSINESS
          </p>

          <h2>
            Looking for a
            <br />
            <span>Reliable Material Supply?</span>
          </h2>

          <p>
            Connect with SUPATEK to discuss your polymer
            raw material, masterbatch and industrial
            nylon supply requirements.
          </p>

          <a
            href={`mailto:${businessEmail}`}
            className="btn-primary contact-button"
          >
            Email SUPATEK <span>↗</span>
          </a>
        </div>

        <div className="contact-side">
          <span className="contact-label">
            BUSINESS ENQUIRIES
          </span>

          <h3>Start a Conversation.</h3>

          <p>
            For product enquiries, supply discussions
            and business opportunities, reach out to us
            through email.
          </p>

          <div className="contact-divider"></div>

          <span className="contact-label">
            OUR APPROACH
          </span>

          <strong>Professional. Reliable. Business-focused.</strong>
        </div>

      </div>
    </section>
  )
}

export default Contact
