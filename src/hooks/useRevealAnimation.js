import { useEffect } from 'react'

export function useRevealAnimation() {
  useEffect(() => {
    document.documentElement.classList.add('reveal-ready')
    const elements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' })

    elements.forEach((element) => observer.observe(element))

    const mutationObserver = new MutationObserver(() => {
      document.querySelectorAll('[data-reveal]:not([data-reveal-observed])').forEach((element) => {
        element.setAttribute('data-reveal-observed', 'true')
        observer.observe(element)
      })
    })
    mutationObserver.observe(document.getElementById('root'), { childList: true, subtree: true })

    return () => {
      document.documentElement.classList.remove('reveal-ready')
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])
}
