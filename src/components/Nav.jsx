import { useEffect, useState } from 'react'
import './Nav.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = ['services', 'how', 'pricing']
      let current = ''
      sections.forEach(id => {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) current = id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#" className="nav-logo">
        ORI <em>&</em> CO.
      </a>
      <ul className="nav-links">
        {[['#services', 'Services'], ['#how', 'Process'], ['#pricing', 'Pricing'], ['#work', 'Work'], ['#contact', 'Contact']].map(([href, label]) => (
          <li key={href}>
            <a
              href={href}
              className={active === href.replace('#', '') ? 'active' : ''}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <button className="nav-cta">Start a Project</button>
    </nav>
  )
}
