export default function Hero() {
  const handleMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--pointer-x', `${x * 18}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${y * 18}px`)
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
  }

  const handleLeave = (event) => {
    event.currentTarget.style.setProperty('--pointer-x', '0px')
    event.currentTarget.style.setProperty('--pointer-y', '0px')
  }

  return (
    <section className="hero-banner relative min-h-[650px] overflow-hidden bg-[linear-gradient(135deg,#fbfaf7_55%,#eee8ff)]" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div className="hero-grid-pattern absolute inset-0 opacity-40" />
      <div className="hero-spotlight absolute inset-0" />
      <div className="hero-glow absolute -right-20 -top-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,#dacfff_0%,transparent_68%)]" />
      <div className="absolute bottom-[-180px] left-[35%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,#f2dff1_0%,transparent_68%)] opacity-70" />
      <div className="relative mx-auto grid min-h-[650px] w-[calc(100%-40px)] max-w-[1180px] place-items-center">
        <div className="relative z-10 py-12 text-center">
          <div className="hero-eyebrow mb-6 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.16em]"><span className="h-2 w-2 rounded-full bg-[#8c70db]" />Your vision, brought to life.</div>
          <h1 className="hero-heading mx-auto mb-6 max-w-[620px] font-[Manrope] text-5xl leading-[1.03] font-extrabold tracking-[-3px] md:text-[70px] md:tracking-[-4.5px]"><span className="text-[#31265f]">Best Delhi NCR Website Development Company</span><br />Built for <em className="text-[#5d3da6]">Growth</em></h1>
          <p className="hero-copy mx-auto max-w-[510px] text-base leading-7 text-[#66667a] md:text-lg">GlobalWebDevs creates fast, strategic and conversion-focused websites for businesses in Delhi, Noida, Gurugram, Ghaziabad, Faridabad and across Delhi NCR.</p>
          <div className="hero-actions mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-center">
            <a className="hero-primary-button group inline-flex min-h-14 items-center gap-6 rounded-full bg-[#15152a] px-5 py-3 font-bold text-white shadow-[0_14px_32px_rgba(21,21,42,.18)]" href="#contact-us">Start your project <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#15152a] transition-transform duration-300 group-hover:rotate-45">↗</span></a>
            <a className="hero-secondary-button group inline-flex min-h-14 items-center gap-6 rounded-full border border-[#aaa6b5] bg-white/90 px-5 py-3 font-bold text-[#15152a] backdrop-blur-sm" href="#services">View services <span className="transition-transform duration-300 group-hover:translate-x-1">→</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
