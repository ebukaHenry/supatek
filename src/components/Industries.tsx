
const industries = [
  {
    number: '01',
    title: 'Plastic Manufacturing',
    description:
      'Polymer raw materials for businesses involved in plastic processing and production.',
    symbol: 'PM',
  },
  {
    number: '02',
    title: 'Packaging Production',
    description:
      'Material supply options for businesses producing plastic packaging solutions.',
    symbol: 'PP',
  },
  {
    number: '03',
    title: 'Nylon & Film Production',
    description:
      'Industrial nylon materials and rolls for film and flexible packaging operations.',
    symbol: 'NF',
  },
  {
    number: '04',
    title: 'Polymer Distribution',
    description:
      'Material sourcing and supply options for polymer traders and distributors.',
    symbol: 'PD',
  },
]

function Industries() {
  return (
    <section className="industries-section" id="industries">
      <div className="industries-container">

        <div className="section-heading industries-heading">
          <div>
            <p className="section-eyebrow">
              INDUSTRIES WE SERVE
            </p>

            <h2>
              Materials for
              <br />
              <span>Different Industries.</span>
            </h2>
          </div>

          <p className="section-description">
            Our range of polymer and industrial materials
            supports businesses across different areas
            of plastic production and distribution.
          </p>
        </div>

        <div className="industries-grid">
          {industries.map((industry) => (
            <article
              className="industry-card"
              key={industry.number}
            >
              <div className="industry-top">
                <span>{industry.symbol}</span>
                <small>{industry.number}</small>
              </div>

              <h3>{industry.title}</h3>

              <p>{industry.description}</p>

              <div className="industry-line"></div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Industries
