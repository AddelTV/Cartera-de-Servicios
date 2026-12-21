const heroImage = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=72'

function Hero() {
  const scrollTo = (event, id) => {
    event.preventDefault()
    const target = document.querySelector(id)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="inicio" className="relative h-screen h-[100svh] overflow-hidden bg-navy pt-20 pb-6 sm:pt-24 sm:pb-8 lg:pt-24 lg:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(8,126,172,0.38),transparent_45%),radial-gradient(ellipse_at_85%_35%,rgba(25,188,224,0.12),transparent_42%),radial-gradient(ellipse_at_50%_100%,rgba(8,126,172,0.22),transparent_55%),linear-gradient(135deg,#10243A_0%,#0B1A2D_55%,#10243A_100%)]" />
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-tech/15 blur-[100px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan/10 blur-[120px]" />
        <div className="absolute top-1/4 left-1/2 h-px w-56 -translate-x-1/2 -rotate-[18deg] bg-gradient-to-r from-transparent via-cyan/25 to-transparent" />
        <div className="absolute right-[12%] bottom-[18%] h-24 w-24 rotate-45 rounded-[1.5rem] border border-white/[0.06]" />
        <div className="absolute top-[22%] left-[8%] h-2 w-2 rounded-full bg-cyan/50 shadow-[0_0_14px_#19BCE0]" />
        <div className="absolute top-[34%] right-[10%] h-1.5 w-1.5 rounded-full bg-white/30" />
        <div className="absolute bottom-[28%] left-[32%] h-1 w-1 rounded-full bg-cyan/40" />
      </div>

      <div className="relative mx-auto grid h-full w-full max-w-7xl items-center gap-6 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        <div className="reveal-up max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-cyan uppercase">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_#19BCE0]" />
            Innovación al alcance de todos
          </div>

          <h1 className="text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-[3rem]">
            Impulsamos tu mundo con{' '}
            <span className="relative text-cyan">
              tecnología
              <svg className="absolute -bottom-2 left-0 w-full text-cyan/50" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                <path d="M2 8c40-6 92-8 196-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{' '}
            y formación.
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-6 text-white/70 sm:text-base sm:leading-7">
            Servicios informáticos, cursos prácticos y soluciones digitales para aprender, crear y conectarse.
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <a
              href="#servicios"
              onClick={(e) => scrollTo(e, '#servicios')}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan px-5 py-3 text-sm font-semibold text-navy shadow-lg shadow-cyan/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3fd0ef] hover:shadow-xl hover:shadow-cyan/25"
            >
              Explorar servicios
              <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="currentColor" aria-hidden="true">
                <path d="M10.8 3.3 9.2 4.9l4.4 4.4H3v2.2h10.6l-4.4 4.4 1.6 1.6 7-7z" />
              </svg>
            </a>
            <a
              href="#nosotros"
              onClick={(e) => scrollTo(e, '#nosotros')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-cyan/50 hover:bg-white/5"
            >
              Conoce más
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-cyan" fill="currentColor" aria-hidden="true">
                <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm1 12H9v-2h2v2zm0-4H9V6h2v4z" />
              </svg>
            </a>
          </div>

          <div className="mt-6 hidden flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-5 lg:flex">
            {[
              { value: '100%', label: 'enfoque comunitario' },
              { value: '24/7', label: 'conexión continua' },
              { value: '03', label: 'áreas de acción' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-[10px] font-medium tracking-wide text-white/50 uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-up relative mx-auto w-full max-w-xl lg:max-w-none" style={{ animationDelay: '120ms' }}>
          <div className="relative rounded-[1.5rem] border border-white/10 bg-white/5 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="relative overflow-hidden rounded-[1.25rem]">
              <img
                src={heroImage}
                alt="Personas usando tecnología para aprender y crear"
                className="h-[160px] w-full object-cover sm:h-[260px] lg:h-[min(52svh,460px)]"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 hidden sm:block">
                <div className="inline-flex max-w-xs items-center gap-3 rounded-2xl border border-white/15 bg-navy/85 p-3.5 shadow-xl backdrop-blur-md">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-cyan uppercase">Tecnología con propósito</p>
                    <p className="mt-1 text-xs text-white/70">Aprender, crear y conectar.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -top-4 left-5 hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-[11px] font-semibold text-white shadow-xl backdrop-blur-md sm:block">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-cyan" />
            Joven Club · Cuba
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
