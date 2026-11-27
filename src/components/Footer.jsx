import logo from '../assets/GlobalWebDevs Purple Logo.png'

export default function Footer() {
  return (
    <footer className="min-h-[120px] bg-[#171725] text-white">
      <div className="mx-auto flex min-h-[150px] w-[calc(100%-32px)] max-w-[1180px] flex-col items-center justify-center gap-5 text-center md:min-h-[120px] md:w-[calc(100%-48px)] md:flex-row md:justify-between md:text-left">
        <a className="flex h-16 w-[240px] items-center justify-center md:h-20 md:w-[300px] md:justify-start" href="#top" aria-label="GlobalWebDevs back to top">
          <img className="h-full w-full object-contain" src={logo} alt="GlobalWebDevs" />
        </a>
        <p className="text-xs text-[#9a99a8]">© 2026 GlobalWebDevs Studio</p>
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-xs md:flex-nowrap md:justify-end md:gap-x-6" aria-label="Footer navigation">
          <a className="transition hover:text-[#b9a7ee]" href="#services">Tech solutions</a>
          <a className="transition hover:text-[#b9a7ee]" href="#work">Our work</a>
          <a className="transition hover:text-[#b9a7ee]" href="#process">Process</a>
          <a className="transition hover:text-[#b9a7ee]" href="#about">About us</a>
          <a className="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 font-bold whitespace-nowrap text-[#15152a] transition hover:bg-[#b9a7ee]" href="#contact">Get in touch</a>
        </nav>
      </div>
    </footer>
  )
}

