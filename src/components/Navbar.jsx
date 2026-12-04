import { useEffect, useRef, useState } from 'react'
import logoIcon from '../assets/globalwebdevs_icon_only_transparent.png'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef(null)

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setServicesOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') setServicesOpen(false)
    }

    document.addEventListener('pointerdown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    setServicesOpen(false)
  }

  const serviceLinks = [
    ['Website Development', '#service/web-development'],
    ['Custom Web Apps', '#service/custom-web-apps'],
    ['Domain Purchase', '#service/domain-purchase'],
    ['Hosting', '#service/hosting'],
    ['AI Integration', '#service/ai-integration'],
    ['Business Automation', '#service/business-automation'],
    ['E-Commerce Website', '#service/e-commerce-website'],
  ]

  return (
    <header className="sticky top-0 z-50 h-[84px] border-b border-[#15152a]/7 bg-[#fbfaf7]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-full w-[calc(100%-40px)] max-w-[1180px] items-center justify-between" aria-label="Main navigation">
        <a className="flex h-14 shrink-0 items-center gap-2" href="#top" aria-label="GlobalWebDevs home">
          <img className="h-12 w-12 object-contain md:h-14 md:w-14" src={logoIcon} alt="" />
          <span className="font-[Manrope] text-lg font-extrabold tracking-[-1px] text-[#15152a] md:text-xl">
            <span className="text-[#7252d6]">Global</span>WebDevs
          </span>
        </a>
        <button className="grid h-11 w-11 place-items-center rounded-full text-2xl md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label="Toggle menu">☰</button>
        <div id="primary-navigation" className={`${menuOpen ? 'flex' : 'hidden'} absolute left-5 right-5 top-[76px] flex-col gap-1 rounded-2xl border border-[#dedde5] bg-white p-2.5 shadow-2xl md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          <div ref={servicesRef} className="relative flex flex-col md:flex-row md:items-center">
            <button className="rounded-lg px-3 py-3 text-left text-sm font-semibold transition hover:text-[#7252d6] md:px-0 md:py-0" type="button" onClick={() => setServicesOpen((open) => !open)} aria-expanded={servicesOpen} aria-controls="services-dropdown">Services</button>
            <div id="services-dropdown" className={`${servicesOpen ? 'flex' : 'hidden'} flex-col gap-1 py-2 md:absolute md:left-[-20px] md:top-[34px] md:w-[230px] md:rounded-xl md:border md:border-[#dedde5] md:bg-white md:p-2 md:shadow-xl`}>
              {serviceLinks.map(([label, href]) => <a key={label} className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-[#f3efff] hover:text-[#7252d6]" href={href} onClick={closeMenu}>{label}</a>)}
            </div>
          </div>
          {['Portfolio', 'About us', 'Contact us'].map((item, index) => {
            const href = ['#portfolio', '#about', '#contact-us'][index]
            return <a key={item} className="rounded-lg px-3 py-3 text-sm font-semibold transition hover:text-[#7252d6] md:px-0 md:py-0" href={href} onClick={closeMenu}>{item}</a>
          })}
          <a className="mt-1 rounded-full bg-[#15152a] px-5 py-3 text-center text-sm font-bold text-white md:mt-0" href="#contact-us" onClick={closeMenu}>Get in touch</a>
        </div>
      </nav>
    </header>
  )
}
