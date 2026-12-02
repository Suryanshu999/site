import logo from '../assets/GlobalWebDevs Purple Logo.png'

export default function Footer() {
  return (
    <footer className="min-h-[120px] bg-[#1f1f2f] text-white">
      <div className="mx-auto flex min-h-[150px] w-[calc(100%-32px)] max-w-[1180px] flex-col items-center justify-center gap-5 text-center md:min-h-[120px] md:w-[calc(100%-48px)] md:flex-row md:justify-between md:text-left">
        <a className="flex h-12 w-[180px] items-center justify-center md:justify-start" href="#top" aria-label="GlobalWebDevs back to top">
          <img className="h-full w-full object-contain" src={logo} alt="GlobalWebDevs" />
        </a>
        <p className="text-xs text-[#9a99a8]">© 2026 GlobalWebDevs</p>
        <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold md:justify-end" aria-label="Footer navigation">
          <a className="transition hover:text-[#b7a4ef]" href="#services">Services</a>
          <a className="transition hover:text-[#b7a4ef]" href="#portfolio">Portfolio</a>
          <a className="transition hover:text-[#b7a4ef]" href="#about">About us</a>
          <a className="transition hover:text-[#b7a4ef]" href="#contact-us">Contact us</a>
          <a className="transition hover:text-[#b7a4ef]" href="#privacy-policy">Privacy Policy</a>
          <a className="transition hover:text-[#b7a4ef]" href="#terms-and-conditions">Terms &amp; Conditions</a>
          <a className="transition hover:text-[#b7a4ef]" href="mailto:support.globalwebdevs@gmail.com">Email us</a>
        </nav>
      </div>
    </footer>
  )
}

