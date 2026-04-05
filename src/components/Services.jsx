import { useReveal } from '../hooks/useReveal'
import './Services.css'

const services = [
  { num: '01', name: 'Brand Strategy & Positioning', desc: 'Defensible positioning and messaging that makes you impossible to confuse with anyone else in your market.', tag: 'Foundation' },
  { num: '02', name: 'AI-Powered Content & SEO', desc: 'High-volume, high-quality content production — articles, social, email — at a pace no traditional agency can match.', tag: 'Execution' },
  { num: '03', name: 'Fractional CMO', desc: 'CMO-level strategic leadership embedded in your business. Board-ready thinking at founder-friendly pricing.', tag: 'Leadership' },
  { num: '04', name: 'Social Media Management', desc: 'End-to-end social presence — strategy, creation, community, and reporting. Every channel. Every month.', tag: 'Ongoing' },
  { num: '05', name: 'Go-To-Market Strategy', desc: 'Launch plans built for speed and precision. From audience mapping to channel mix to week-one execution.', tag: 'Growth' },
  { num: '06', name: 'AEO / AI Visibility', desc: 'Your brand, cited by ChatGPT and Perplexity. We optimise for the answer engines replacing traditional search.', tag: 'Future' },
  { num: '07', name: 'Social Media Advertising', desc: 'Performance campaigns on Meta, LinkedIn, and TikTok — AI-assisted creative, data-driven targeting.', tag: 'Performance' },
  { num: '08', name: 'Website Design', desc: 'Premium, conversion-optimised websites designed to make the right clients say yes before they even reach out.', tag: 'Design' },
]

export default function Services() {
  const ref = useReveal()
  return (
    <section id="services" className="services">
      <div className="services-head reveal" ref={ref}>
        <div>
          <div className="section-label">What We Do</div>
          <h2 className="section-title">Every lever<br />you need to <em>grow.</em></h2>
        </div>
        <p className="section-sub">
          An integrated stack of marketing services — powered by AI, governed by senior strategy.
          No juniors handling your brand. No bloated retainers. Just leverage.
        </p>
      </div>
      <div className="services-list reveal">
        {services.map((s) => (
          <div className="service-row" key={s.num}>
            <div className="srv-num">{s.num}</div>
            <div className="srv-content">
              <div className="srv-name">{s.name}</div>
              <div className="srv-desc">{s.desc}</div>
            </div>
            <div className="srv-right">
              <div className="srv-tag">{s.tag}</div>
              <div className="srv-arrow">→</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
