import Contact from './Contact'

export default function ContactPage() {
  return (
    <main className="min-h-[650px] bg-[linear-gradient(135deg,#fbfaf7_55%,#ddd5f7)]">
      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-16 md:w-[calc(100%-48px)] md:py-24">
        <div className="grid gap-10 md:grid-cols-[42%_58%] md:gap-[70px]">
          <div data-reveal>
            <span className="mb-4 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Contact us</span>
            <h1 className="mb-6 font-[Manrope] text-5xl leading-[1.02] font-extrabold tracking-[-3px] md:text-[68px]">Have an idea?<br />Let's make it <em className="text-[#5d3da6]">real.</em></h1>
            <p className="mb-6 max-w-md leading-8 text-[#666579]">Tell us about your website, web application or digital product. We will review your requirements and reply with clear next steps.</p>
            <div className="grid gap-4 border-t border-[#c9c3df] pt-6">
              <a className="font-bold" href="tel:+917982764705">Call/message us at +91 7982764705</a>
              <a className="font-bold text-[#7252d6]" href="mailto:support.globalwebdevs@gmail.com">support.globalwebdevs@gmail.com</a>
              <address className="not-italic leading-7 text-[#666579]">Global Web Devs<br />Street No. 24, Block C, Molarband Extension, Badarpur, New Delhi, Delhi-110044,India</address>
            </div>
          </div>
          <Contact />
        </div>
        <div className="mt-12 overflow-hidden rounded-[16px] border border-[#c9c3df] bg-white shadow-[0_18px_45px_rgba(67,57,105,.10)]" data-reveal>
          <iframe
            className="h-[380px] w-full border-0"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d876.611315981235!2d77.31324266954053!3d28.496248398483736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce7b36eea46e7%3A0xdd1fde4a87dea75a!2sGlobal%20Web%20Devs!5e0!3m2!1sen!2sin!4v1796464095761!5m2!1sen!2sin"
            title="GlobalWebDevs location"
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </main>
  )
}
