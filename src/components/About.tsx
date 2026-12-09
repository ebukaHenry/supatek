
function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-visual">
          <div className="about-visual-content">
            {/* <span>SUPATEK</span>
            <h3>Materials That Move Industry.</h3>
            <p>POLYMER & INDUSTRIAL MATERIALS SUPPLY</p> */}
          </div>

            <video width="640" height="360" controls>
              {/* For a file at public/videos/intro.mp4 */}
              <source src="/supa-teck-vid.mp4" type="video/mp4" />
            </video>
          

          <div className="about-decoration"></div>
        </div>

        <div className="about-content">
          <p className="section-eyebrow">
            ABOUT SUPATEK
          </p>

          <h2>
            Connecting Industry
            With <span>Essential Materials.</span>
          </h2>

          <p className="about-description">
            SUPATEK is a distributor of plastic raw materials
            and industrial polymer products, serving the
            material supply needs of businesses and manufacturers.
          </p>

          <p className="about-description">
            Our product range includes polyethylene and
            polypropylene materials, masterbatch colours,
            and industrial nylon materials supplied in
            different forms and packaging options.
          </p>

          <p className="about-description">
            We focus on providing access to a diverse range
            of materials sourced from factories, with options
            that include different grades, qualities and
            packaging arrangements.
          </p>

          <a href="#products" className="about-link">
            Explore Our Products <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default About
