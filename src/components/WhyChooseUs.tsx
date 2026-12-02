
interface FeatureCardProps {
  number: string
  title: string
  description: string
  detail?: string
}

function FeatureCard({
  number,
  title,
  description,
  detail,
}: FeatureCardProps) {
  return (
    <article className="feature-card">
      <span className="feature-number">{number}</span>

      <h3>{title}</h3>

      <p>{description}</p>

      {detail && (
        <span className="feature-detail">{detail}</span>
      )}
    </article>
  )
}

function WhyChooseUs() {
  const features: FeatureCardProps[] = [
    {
      number: '01',
      title: 'Diverse Product Range',
      description:
        'Access to polyethylene, polypropylene, masterbatch colours and industrial nylon materials.',
      detail: 'Multiple material categories',
    },
    {
      number: '02',
      title: 'Factory-Sourced Materials',
      description:
        'Products sourced from factories to support the material requirements of industrial buyers.',
      detail: 'Factory supply network',
    },
    {
      number: '03',
      title: 'Different Grades & Qualities',
      description:
        'Material options available in different grades and qualities, according to supply availability.',
      detail: 'Product variety',
    },
    {
      number: '04',
      title: 'Flexible Packaging Options',
      description:
        'Packaging options include branded bags bearing the company name or plain packaging.',
      detail: 'Packaging flexibility',
    },
  ]

  return (
    <section className="why-section">
      <div className="why-container">

        <div className="why-heading">
          <p className="section-eyebrow">
            THE SUPATEK APPROACH
          </p>

          <h2>
            A Supply Partner
            <br />
            <span>For Your Business.</span>
          </h2>

          <p>
            We bring together a range of industrial
            polymer materials, different product options
            and flexible packaging arrangements to serve
            business supply needs.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <FeatureCard
              key={feature.number}
              number={feature.number}
              title={feature.title}
              description={feature.description}
              detail={feature.detail}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
