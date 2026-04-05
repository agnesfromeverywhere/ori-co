import './Pricing.css'

const plans = [
  {
    name: 'Signal — Audit',
    price: '$1,500',
    unit: 'AUD — one-off',
    desc: 'The foundation layer. For businesses needing clarity before committing to ongoing work.',
    features: ['Brand & AI visibility audit', 'Competitor landscape snapshot', '90-day priority roadmap', 'Positioning statement', 'Messaging framework'],
    cta: 'Get Started →',
    variant: 'outline',
    featured: false,
  },
  {
    name: 'Engine — Retainer',
    price: '$3,500',
    unit: 'AUD / month',
    desc: 'The ongoing execution layer. Consistent output, senior strategy, monthly performance reporting.',
    features: ['Monthly content strategy + AI production', 'Social media management', 'Performance tracking + reporting', 'Brand governance', '1 strategy call per month', 'Email marketing'],
    cta: 'Start Engine →',
    variant: 'fill',
    featured: true,
    badge: 'Most Popular',
  },
  {
    name: 'Architect — Full Build',
    price: '$10,000',
    unit: 'AUD — one-off',
    desc: 'The complete marketing system build. For founders ready to invest in infrastructure that compounds.',
    features: ['Full brand identity or rebrand', 'Website design & copy', 'Content engine setup', 'Go-to-market strategy', '90-day launch sprint', 'AEO optimisation'],
    cta: "Let's Build →",
    variant: 'outline',
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="pricing-head reveal">
        <div>
          <div className="section-label">Investment</div>
          <h2 className="section-title">Transparent pricing.<br /><em>No surprises.</em></h2>
        </div>
        <p className="section-sub">
          Three tiers for different growth stages. All include senior strategic oversight
          and AI-powered execution — in English and French.
        </p>
      </div>
      <div className="pricing-grid">
        {plans.map((p) => (
          <div className={`pricing-card reveal ${p.featured ? 'featured' : ''}`} key={p.name}>
            {p.badge && <div className="featured-badge">{p.badge}</div>}
            <div className="plan-name">{p.name}</div>
            <div className="plan-price">
              {p.price}
              <span className="plan-unit">{p.unit}</span>
            </div>
            <div className="plan-desc">{p.desc}</div>
            <div className="plan-divider" />
            <ul className="plan-features">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button className={`plan-cta ${p.variant}`}>{p.cta}</button>
          </div>
        ))}
      </div>
    </section>
  )
}
