import { useEffect, useRef } from 'react'

export function useReveal() {
  const ref = useRef(null)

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

    const el = ref.current
    if (el) {
      // Observe the element itself and all .reveal children
      const revealEls = el.querySelectorAll('.reveal')
      revealEls.forEach((r) => observer.observe(r))
      if (el.classList.contains('reveal')) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return ref
}

// Standalone hook — attach to any container to auto-observe all .reveal inside it
export function useRevealAll() {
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
}
