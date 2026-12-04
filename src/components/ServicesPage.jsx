import { services } from './ServicePage'

const icons = {
  'web-development': '</>',
  'custom-web-apps': '▦',
  'domain-purchase': '◎',
  'hosting': '☁',
  'ai-integration': '✦',
  'business-automation': '↻',
  'e-commerce-website': '▣',
}

export default function ServicesPage() {
  return (
    <main className="min-h-[650px] bg-[linear-gradient(135deg,#fbfaf7_55%,#f1edff)]">
      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-16 md:w-[calc(100%-48px)] md:py-24">
        <div className="mb-12 max-w-[760px]" data-reveal>
          <span className="mb-4 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Our services</span>
          <h1 className="mb-6 font-[Manrope] text-5xl leading-[1.02] font-extrabold tracking-[-3px] md:text-[68px]">Digital services built for growth</h1>
          <p className="max-w-[650px] text-lg leading-8 text-[#666579]">Explore our complete range of website development, custom applications, AI and business automation, domain and hosting services.</p>
        </div>

        <div className="grid border-y border-[#dedde5] md:grid-cols-2">
          {Object.entries(services).map(([slug, service], index) => (
            <article className="flex min-h-[300px] flex-col border-b border-[#dedde5] p-7 md:border-r md:p-9 md:[&:nth-child(2n)]:border-r-0" data-reveal style={{ '--delay': `${index * 80}ms` }} key={slug}>
              <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-[#ece7ff] text-xl font-bold text-[#7252d6]">{icons[slug]}</div>
              <span className="mb-2 text-[11px] font-extrabold uppercase tracking-[.14em] text-[#aaa8b4]">0{index + 1}</span>
              <h2 className="mb-3 font-[Manrope] text-2xl font-bold">{service.title}</h2>
              <p className="mb-6 leading-7 text-[#777589]">{service.description}</p>
              <ul className="mb-7 grid gap-2 text-sm text-[#666579]">
                {service.includes.map((item) => <li key={item}>• {item}</li>)}
              </ul>
              <a className="mt-auto text-sm font-bold text-[#7252d6]" href={`#service/${slug}`}>View {service.title} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
