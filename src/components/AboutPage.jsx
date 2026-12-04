import { processSteps } from '../data/siteData'

export default function AboutPage() {
  return (
    <main className="min-h-[650px] bg-[#fbfaf7]">
      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-16 md:w-[calc(100%-48px)] md:py-24">
        <div className="grid gap-12 md:grid-cols-[48%_52%]" data-reveal>
          <div>
            <span className="mb-4 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">About GlobalWebDevs</span>
            <h1 className="mb-6 font-serif text-5xl leading-[1.02] tracking-[-3px] md:text-[68px]">Small team.<br /><em className="text-[#5d3da6]">Big thinking.</em></h1>
          </div>
          <div>
            <p className="mb-5 text-xl leading-9 text-[#4f4e60]">GlobalWebDevs is a digital studio for ambitious brands and growing businesses.</p>
            <p className="leading-8 text-[#666579]">We combine strategy and modern website development to create clear, purposeful and dependable digital experiences. Our process stays close, collaborative and straightforward—from the first conversation to launch day.</p>

            <article className="mt-8 border-l-2 border-[#7252d6] pl-5" data-reveal>
              <span className="mb-2 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Meet the Founder</span>
              <p className="leading-7 text-[#666579]">A full-stack MERN developer and AI enthusiast, our founder builds scalable, end-to-end web applications and practical ML prototypes. With hands-on experience, they create responsive interfaces from design mockups, develop reliable backend APIs and troubleshoot frontend and backend issues. They bring a strong foundation in problem-solving, Git workflows and RESTful API design to every GlobalWebDevs project.</p>
            </article>
          </div>
        </div>

        <div className="mt-16 grid border-y border-[#dedde5] md:grid-cols-3">
          {[
            ['300+', 'Projects delivered'],
            ['5×', 'Average growth uplift'],
            ['100%', 'Built around you'],
          ].map(([value, label], index) => (
            <div className="flex min-h-[150px] flex-col justify-end border-b border-[#dedde5] py-7 md:border-r md:border-b-0 md:px-7 md:last:border-r-0" data-reveal style={{ '--delay': `${index * 100}ms` }} key={label}>
              <strong className="font-serif text-5xl text-[#5d3da6]">{value}</strong>
              <span className="mt-2 text-sm text-[#777589]">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[42%_58%]">
          <div data-reveal>
            <span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">How we work</span>
            <h2 className="font-[Manrope] text-4xl font-bold leading-tight tracking-[-2px]">Simple process.<br /><em className="text-[#5d3da6]">Serious impact.</em></h2>
          </div>
          <div className="border-t border-[#dedde5]">
            {processSteps.map(([number, title, text], index) => (
              <article className="grid min-h-[112px] grid-cols-[50px_1fr] items-center border-b border-[#dedde5]" data-reveal style={{ '--delay': `${index * 100}ms` }} key={number}>
                <b className="text-xs text-[#7252d6]">{number}</b>
                <div><h3 className="mb-1 font-[Manrope] font-bold">{title}</h3><p className="text-sm leading-6 text-[#777589]">{text}</p></div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-[20px] bg-[#171725] p-8 text-white md:p-12" data-reveal>
          <span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#b7a4ef]">Our values</span>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ['Clarity', 'Clear thinking, honest communication and no unnecessary complexity.'],
              ['Craft', 'Careful design and reliable development in every detail.'],
              ['Partnership', 'We work closely with clients as an extension of their team.'],
            ].map(([title, text]) => (
              <div key={title}><h3 className="mb-3 font-[Manrope] text-xl font-bold">{title}</h3><p className="leading-7 text-[#aaa9b7]">{text}</p></div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
