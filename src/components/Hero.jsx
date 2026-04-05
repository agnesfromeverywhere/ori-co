import './Hero.css'

const stats = [
  { num: '8', suffix: '+', label: 'Years senior experience' },
  { num: '3', suffix: '×', label: 'Faster than traditional agencies' },
  { num: '2', suffix: '', label: 'Languages — EN & FR' },
  { num: 'AU', suffix: '+EU', label: 'Market expertise' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-eyebrow">AI-Powered Marketing — Sydney & Paris</div>
          <h1 className="hero-title">
            Marketing that<br />
            <em>scales</em> beyond<br />
            your team.
          </h1>
        </div>
        <div className="hero-right">
          <p className="hero-desc">
            We give small businesses and B2B founders the marketing infrastructure
            that used to require a full in-house team. Senior strategy.
            AI-powered execution. Built to compound.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Start a Project</button>
            <button className="btn-ghost">See Our Work →</button>
          </div>
        </div>
      </div>
      <div className="hero-bar">
        {stats.map((s) => (
          <div className="hero-bar-item" key={s.label}>
            <div className="bar-num">
              {s.num}<em>{s.suffix}</em>
            </div>
            <div className="bar-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
