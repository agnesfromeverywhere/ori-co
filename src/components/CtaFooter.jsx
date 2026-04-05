import './CtaFooter.css'

export function Cta() {
  return (
    <div className="cta-strip reveal">
      <div>
        <h2 className="cta-title">
          Ready to stop being the<br /><em>bottleneck</em> in your growth?
        </h2>
        <p className="cta-sub">
          Book a free 30-minute strategy call. We'll tell you exactly where your biggest
          marketing leverage is — and whether we're the right fit.
        </p>
      </div>
      <div className="cta-right">
        <button className="btn-primary cta-btn">Book Free Call →</button>
        <div className="cta-note">No commitment — 30 minutes</div>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">ORI <em>&</em> CO.</div>
      <ul className="footer-links">
        {['Services', 'Work', 'Pricing', 'Contact'].map(l => (
          <li key={l}><a href="#">{l}</a></li>
        ))}
      </ul>
      <div className="footer-copy">© 2026 ORI & CO. — Sydney & Paris</div>
    </footer>
  )
}
