<<<<<<< HEAD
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
    return () => {
      document.documentElement.classList.remove('reveal-ready')
      observer.disconnect()
    }
  }, [])
}
=======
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
    return () => {
      document.documentElement.classList.remove('reveal-ready')
      observer.disconnect()
    }
  }, [])
}
>>>>>>> 775b170a2eee08e99f6666958b6256fdf890b66c
