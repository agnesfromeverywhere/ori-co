import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Process from './components/Process'
import Pricing from './components/Pricing'
import { Cta, Footer } from './components/CtaFooter'
import './styles/global.css'

export default function App() {
  // Global reveal observer — catches all .reveal elements across the page
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Pricing />
      <Cta />
      <Footer />
    </>
  )
}
