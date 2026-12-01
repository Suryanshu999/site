import { projects } from '../data/siteData'

export default function PortfolioPage() {
  return (
    <main className="min-h-[650px] bg-[#f8f7f3]">
      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-16 md:w-[calc(100%-48px)] md:py-24">
        <div className="mb-12 max-w-[760px]" data-reveal>
          <span className="mb-4 block text-[11px] font-extrabold uppercase tracking-[.16em] text-[#7252d6]">Portfolio</span>
          <h1 className="mb-6 font-[Manrope] text-5xl leading-[1.02] font-extrabold tracking-[-3px] md:text-[68px]">Top digital projects</h1>
          <p className="max-w-[650px] text-lg leading-8 text-[#666579]">A selection of websites and digital products created for brands across AI, lifestyle, interior design and architecture.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <article className="min-w-0" data-reveal style={{ '--delay': `${index * 120}ms` }} key={project.title}>
              <div className={`group h-[300px] overflow-hidden rounded-[14px] p-5 md:h-[390px] md:p-7 ${project.theme === 'violet' ? 'bg-gradient-to-br from-[#dcd4ff] to-[#8c72d1]' : project.theme === 'peach' ? 'bg-gradient-to-br from-[#f9dec9] to-[#c88f76]' : project.theme === 'coastal' ? 'bg-gradient-to-br from-[#b7dfe2] to-[#4d8992]' : 'bg-gradient-to-br from-[#d6d1c7] to-[#726f66]'}`}>
                <a className="relative block h-full overflow-hidden rounded-xl bg-[#171725] shadow-[0_28px_55px_rgba(33,29,55,.28)]" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} website`}>
                  <div className="flex h-[38px] items-center gap-1.5 px-3 text-[9px] text-[#aaaabd] bg-[#202136]"><span className="h-1.5 w-1.5 rounded-full bg-[#ef826f]" /><span className="h-1.5 w-1.5 rounded-full bg-[#ecc75d]" /><span className="h-1.5 w-1.5 rounded-full bg-[#75ba83]" /><small className="mx-auto truncate px-2 text-[8px] text-[#d1d1dc]">{project.url}</small></div>
                  <img className="h-[calc(100%-38px)] w-[125%] object-cover object-top transition-[transform,filter] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.06]" src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
                  <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white text-lg text-[#171725] shadow-lg">↗</span>
                </a>
              </div>
              <div className="flex min-h-[106px] items-start justify-between py-5">
                <div><small className="text-xs text-[#777589]">{project.tag} / Digital product</small><h2 className="mt-2 font-[Manrope] text-xl font-bold md:text-[22px]">{project.label}</h2></div>
                <a className="shrink-0 text-sm font-bold text-[#7252d6]" href={project.url} target="_blank" rel="noopener noreferrer">Visit website ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
