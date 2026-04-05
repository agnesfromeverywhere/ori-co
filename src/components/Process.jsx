import './Process.css'

const steps = [
  { num: 'STEP — 01', title: 'Audit & Diagnose', desc: 'We analyse your brand, market position, competitors, and AI visibility. No assumptions. Only evidence.' },
  { num: 'STEP — 02', title: 'Strategise', desc: 'Positioning, messaging, channel mix, and 90-day roadmap. You approve every decision before we move.' },
  { num: 'STEP — 03', title: 'Build & Launch', desc: 'AI-accelerated execution. Content, campaigns, social, website — delivered fast without sacrificing quality.' },
  { num: 'STEP — 04', title: 'Scale', desc: 'Monthly retainer. We optimise, report, and compound what\'s working. Every month, it gets sharper.' },
]

export default function Process() {
  return (
    <section id="how" className="process">
      <div className="process-head reveal">
        <div className="section-label">The Process</div>
        <h2 className="section-title">Four steps.<br />One <em>compounding</em> system.</h2>
      </div>
      <div className="steps-grid">
        {steps.map((s, i) => (
          <div className={`step reveal reveal-d${i + 1}`} key={s.num}>
            <div className="step-num">{s.num}</div>
            <div className="step-title">{s.title}</div>
            <div className="step-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
