import logoIcon from '../assets/globalwebdevs_icon_only_transparent.png'

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/people/Global-Web-Devs/61596972967931/',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 8.5V6.8c0-.8.5-1 1-1h2V2.1c-.5-.1-1.7-.2-3-.2-2.8 0-4.7 1.7-4.7 4.8v1.8H7v4.2h2.8V22h4.7v-9.3h3.2l.5-4.2h-3.7Z" /></svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/global-web-devs',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.3 3.5A2.3 2.3 0 1 1 5.3 8a2.3 2.3 0 0 1 0-4.5ZM3.2 9.7h4.2V21H3.2V9.7Zm7 0h4v1.6h.1c.6-1.1 2-2.2 4-2.2 4.3 0 5.1 2.8 5.1 6.5V21h-4.2v-4.8c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V21h-4.2V9.7h-1.3Z" /></svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/globalwebdevs100',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.1 2h9.8A5.1 5.1 0 0 1 22 7.1v9.8a5.1 5.1 0 0 1-5.1 5.1H7.1A5.1 5.1 0 0 1 2 16.9V7.1A5.1 5.1 0 0 1 7.1 2Zm-.2 2A3 3 0 0 0 4 7v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H6.9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-2.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" /></svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="min-h-[120px] bg-[#1f1f2f] text-white">
      <div className="mx-auto flex min-h-[150px] w-[calc(100%-32px)] max-w-[1180px] flex-col items-center justify-center gap-5 text-center md:min-h-[150px] md:w-[calc(100%-48px)] md:flex-row md:justify-between md:text-left">
        <a className="flex h-12 shrink-0 items-center justify-center gap-2 md:justify-start" href="#top" aria-label="GlobalWebDevs back to top">
          <img className="h-11 w-11 object-contain" src={logoIcon} alt="" />
          <span className="font-[Manrope] text-lg font-extrabold tracking-[-1px] text-white"><span className="text-[#b7a4ef]">Global</span>WebDevs</span>
        </a>

        <div className="flex flex-col items-center gap-4 md:mx-auto md:items-center">
          <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold" aria-label="Footer navigation">
            <a className="transition hover:text-[#b7a4ef]" href="#services">Services</a>
            <a className="transition hover:text-[#b7a4ef]" href="#portfolio">Portfolio</a>
            <a className="transition hover:text-[#b7a4ef]" href="#about">About us</a>
            <a className="transition hover:text-[#b7a4ef]" href="#contact-us">Contact us</a>
            <a className="transition hover:text-[#b7a4ef]" href="#privacy-policy">Privacy Policy</a>
            <a className="transition hover:text-[#b7a4ef]" href="#terms-and-conditions">Terms &amp; Conditions</a>
            <a className="transition hover:text-[#b7a4ef]" href="mailto:support.globalwebdevs@gmail.com">Email us</a>
          </nav>

          <div className="flex items-center justify-center gap-3" aria-label="Social media links">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.07] fill-white transition hover:-translate-y-0.5 hover:border-[#b7a4ef] hover:bg-[#7252d6] hover:text-white"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <p className="text-xs text-[#9a99a8]">© 2026 GlobalWebDevs</p>
        </div>
      </div>
    </footer>
  )
}

