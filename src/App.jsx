import { useEffect, useState } from 'react'
import { useRevealAnimation } from './hooks/useRevealAnimation'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Contact from './components/Contact'
import ContactPage from './components/ContactPage'
import { ClientStrip, Services, Work, Process, About, Testimonials, FAQ, WhyChooseUs } from './components/SectionComponents'
import ServicePage from './components/ServicePage'
import ServicesPage from './components/ServicesPage'
import PortfolioPage from './components/PortfolioPage'
import AboutPage from './components/AboutPage'
import { PrivacyPolicyPage, TermsAndConditionsPage } from './components/LegalPages'
import Assistant from './components/Assistant'

function App() {
  useRevealAnimation()
  const [serviceSlug, setServiceSlug] = useState(null)
  const [showServicesPage, setShowServicesPage] = useState(false)
  const [showPortfolioPage, setShowPortfolioPage] = useState(false)
  const [showAboutPage, setShowAboutPage] = useState(false)
  const [showContactPage, setShowContactPage] = useState(false)
  const [showPrivacyPage, setShowPrivacyPage] = useState(false)
  const [showTermsPage, setShowTermsPage] = useState(false)

  useEffect(() => {
    const updateRoute = () => {
      const serviceMatch = window.location.hash.match(/^#service\/([a-z-]+)$/)
      const descriptions = {
        '#services': 'Explore website development, custom web apps, business automation, domain, hosting and AI integration services for growing Delhi NCR businesses.',
        '#portfolio': 'View GlobalWebDevs website development and digital product projects for businesses across industries.',
        '#about': 'Learn about GlobalWebDevs, a Delhi NCR website development company focused on strategy, design and dependable engineering.',
        '#contact-us': 'Discuss your website or web application project with GlobalWebDevs. Request a free consultation.',
      }
      const titles = {
        '#services': 'Website Development Services Delhi NCR | GlobalWebDevs',
        '#portfolio': 'Website Development Portfolio | GlobalWebDevs',
        '#about': 'About Our Delhi NCR Website Development Company | GlobalWebDevs',
        '#contact-us': 'Contact a Delhi NCR Website Development Company | GlobalWebDevs',
        '#privacy-policy': 'Privacy Policy | GlobalWebDevs',
        '#terms-and-conditions': 'Terms and Conditions | GlobalWebDevs',
      }
      const serviceTitles = {
        'web-development': 'Website Development in Delhi NCR',
        'custom-web-apps': 'Custom Web Application Development',
        'domain-purchase': 'Domain Purchase and Setup',
        'hosting': 'Website Hosting Services',
        'ai-integration': 'AI Integration for Websites and Apps',
        'business-automation': 'Business Automation Services',
        'e-commerce-website': 'E-Commerce Website Development',
      }
      let title = 'Best Delhi NCR Website Development Company | GlobalWebDevs'
      let description = 'GlobalWebDevs is a Delhi NCR website development company creating fast, responsive and conversion-focused websites and digital products.'

      if (serviceMatch) {
        title = `${serviceTitles[serviceMatch[1]] || 'Website Development'} | GlobalWebDevs`
      } else if (titles[window.location.hash]) {
        title = titles[window.location.hash]
      }
      if (descriptions[window.location.hash]) description = descriptions[window.location.hash]

      document.title = title
      const descriptionMeta = document.querySelector('meta[name="description"]')
      if (descriptionMeta) descriptionMeta.setAttribute('content', description)

      setServiceSlug(serviceMatch ? serviceMatch[1] : null)
      setShowServicesPage(window.location.hash === '#services')
      setShowPortfolioPage(window.location.hash === '#portfolio')
      setShowAboutPage(window.location.hash === '#about')
      setShowContactPage(window.location.hash === '#contact-us')
      setShowPrivacyPage(window.location.hash === '#privacy-policy')
      setShowTermsPage(window.location.hash === '#terms-and-conditions')
      if (serviceMatch || ['#services', '#portfolio', '#about', '#contact-us', '#privacy-policy', '#terms-and-conditions'].includes(window.location.hash)) {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }

    updateRoute()
    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  const handleHeroMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--pointer-x', `${x * 18}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${y * 18}px`)
  }

  const handleHeroLeave = (event) => {
    event.currentTarget.style.setProperty('--pointer-x', '0px')
    event.currentTarget.style.setProperty('--pointer-y', '0px')
  }

  return (
    <div className="w-full overflow-x-hidden bg-[#fbfaf7]">
      <a className="fixed left-4 top-[-100px] z-[100] rounded-lg bg-[#15152a] px-4 py-3 font-bold text-white focus:top-4" href="#top">Skip to main content</a>
      <Navbar />

      <main id="top" tabIndex="-1">
        {showPrivacyPage ? (
          <PrivacyPolicyPage />
        ) : showTermsPage ? (
          <TermsAndConditionsPage />
        ) : showContactPage ? (
          <ContactPage />
        ) : showPortfolioPage ? (
          <>
            <PortfolioPage />
            <section className="bg-[#ddd5f7] py-16 md:py-24" id="contact">
              <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] gap-10 md:w-[calc(100%-48px)] md:grid-cols-[42%_58%] md:gap-[70px]">
                <div data-reveal><span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Start a project</span><h2 className="font-[Manrope] text-4xl leading-tight font-bold tracking-[-2px] md:text-[52px]">Have an idea?<br />Let's make it <em className="text-[#5d3da6]">real.</em></h2><p className="my-6 max-w-md leading-7 text-[#666579]">Tell us what you're building. We'll come back with honest thoughts and clear next steps.</p><a className="font-bold border-b border-[#15152a]" href="tel:+917982764705">Call/message us at +91 7982764705</a></div>
                <Contact />
              </div>
            </section>
          </>
        ) : showAboutPage ? (
          <>
            <AboutPage />
            <section className="bg-[#ddd5f7] py-16 md:py-24" id="contact">
              <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] gap-10 md:w-[calc(100%-48px)] md:grid-cols-[42%_58%] md:gap-[70px]">
                <div data-reveal><span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Start a project</span><h2 className="font-[Manrope] text-4xl leading-tight font-bold tracking-[-2px] md:text-[52px]">Have an idea?<br />Let's make it <em className="text-[#5d3da6]">real.</em></h2><p className="my-6 max-w-md leading-7 text-[#666579]">Tell us what you're building. We'll come back with honest thoughts and clear next steps.</p><a className="font-bold border-b border-[#15152a]" href="tel:+917982764705">Call/message us at +91 7982764705</a></div>
                <Contact />
              </div>
            </section>
          </>
        ) : showServicesPage ? (
          <>
            <ServicesPage />
            <section className="bg-[#ddd5f7] py-16 md:py-24" id="contact">
              <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] gap-10 md:w-[calc(100%-48px)] md:grid-cols-[42%_58%] md:gap-[70px]">
                <div data-reveal><span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Start a project</span><h2 className="font-[Manrope] text-4xl leading-tight font-bold tracking-[-2px] md:text-[52px]">Have an idea?<br />Let's make it <em className="text-[#5d3da6]">real.</em></h2><p className="my-6 max-w-md leading-7 text-[#666579]">Tell us what you're building. We'll come back with honest thoughts and clear next steps.</p><a className="font-bold border-b border-[#15152a]" href="tel:+917982764705">Call/message us at +91 7982764705</a></div>
                <Contact />
              </div>
            </section>
          </>
        ) : serviceSlug ? (
          <>
            <ServicePage slug={serviceSlug} />
            <section className="bg-[#ddd5f7] py-16 md:py-24" id="contact">
              <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] gap-10 md:w-[calc(100%-48px)] md:grid-cols-[42%_58%] md:gap-[70px]">
                <div data-reveal><span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Start a project</span><h2 className="font-[Manrope] text-4xl leading-tight font-bold tracking-[-2px] md:text-[52px]">Have an idea?<br />Let's make it <em className="text-[#5d3da6]">real.</em></h2><p className="my-6 max-w-md leading-7 text-[#666579]">Tell us what you're building. We'll come back with honest thoughts and clear next steps.</p><a className="font-bold border-b border-[#15152a]" href="tel:+917982764705">Call/message us at +91 7982764705</a></div>
                <Contact />
              </div>
            </section>
          </>
        ) : (
          <>
            <Hero onMouseMove={handleHeroMove} onMouseLeave={handleHeroLeave} />
            <ClientStrip />
            <Services />
            <Work />
            <Process />
            <About />
            <WhyChooseUs />
            <Testimonials />
            <FAQ />
            <section className="bg-[#ddd5f7] py-16 md:py-24" id="contact">
              <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] gap-10 md:w-[calc(100%-48px)] md:grid-cols-[42%_58%] md:gap-[70px]">
                <div data-reveal><span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Start a project</span><h2 className="font-[Manrope] text-4xl leading-tight font-bold tracking-[-2px] md:text-[52px]">Have an idea?<br />Let's make it <em className="text-[#5d3da6]">real.</em></h2><p className="my-6 max-w-md leading-7 text-[#666579]">Tell us what you're building. We'll come back with honest thoughts and clear next steps.</p><a className="font-bold border-b border-[#15152a]" href="tel:+917982764705">Call/message us at +91 7982764705</a></div>
                <Contact />
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
      <Assistant />
    </div>
  )
}

export default App
