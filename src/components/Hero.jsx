const heroImage = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85'

function Hero() {
  const scrollTo = (event, id) => {
    event.preventDefault()
    const target = document.querySelector(id)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden bg-navy pt-28 pb-20 sm:pt-32 lg:flex lg:items-center lg:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-tech/30 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full bg-cyan/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_35%)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="reveal-up max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-cyan uppercase">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_#19BCE0]" />
            Innovación al alcance de todos
          </div>

          <h1 className="mt-7 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.65rem]">
            Impulsamos tu mundo con{' '}
            <span className="relative text-cyan">
              tecnología
              <svg className="absolute -bottom-2 left-0 w-full text-cyan/50" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                <path d="M2 8c40-6 92-8 196-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{' '}
            y formación.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            En Joven Club de Computación y Electrónica acercamos las tecnologías a la comunidad:
            servicios informáticos, capacitación práctica y soluciones digitales para que cada
            persona pueda aprender, crear y conectarse con confianza.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#servicios"
              onClick={(e) => scrollTo(e, '#servicios')}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan px-7 py-4 text-sm font-semibold text-navy shadow-lg shadow-cyan/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3fd0ef] hover:shadow-xl hover:shadow-cyan/25"
            >
              Explorar servicios
              <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="currentColor" aria-hidden="true">
                <path d="M10.8 3.3 9.2 4.9l4.4 4.4H3v2.2h10.6l-4.4 4.4 1.6 1.6 7-7z" />
              </svg>
            </a>
            <a
              href="#nosotros"
              onClick={(e) => scrollTo(e, '#nosotros')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-cyan/50 hover:bg-white/5"
            >
              Conoce más
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-cyan" fill="currentColor" aria-hidden="true">
                <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm1 12H9v-2h2v2zm0-4H9V6h2v4z" />
              </svg>
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
            {[
              { value: '+15', label: 'años de experiencia' },
              { value: '100%', label: 'enfoque comunitario' },
              { value: '24/7', label: 'conectando ideas' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-bold text-white sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-white/50 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-up relative mx-auto w-full max-w-xl lg:max-w-none" style={{ animationDelay: '120ms' }}>
          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="overflow-hidden rounded-[1.6rem]">
              <img
                src={heroImage}
                alt="Estudiantes y profesionales usando tecnología para aprender y crear"
                className="h-[320px] w-full object-cover sm:h-[440px] lg:h-[560px]"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
            </div>

            <div className="absolute right-5 bottom-8 left-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="rounded-2xl border border-white/15 bg-navy/85 p-4 shadow-xl backdrop-blur-md sm:min-w-52">
                <div className="flex items-center gap-2 text-cyan">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-[11px] font-bold tracking-widest uppercase">Tecnología con propósito</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-white/75">Aprender, crear y conectar desde tu comunidad.</p>
              </div>
              <div className="hidden rounded-2xl border border-white/15 bg-white/10 p-3 shadow-xl backdrop-blur-md sm:block">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan/20 text-cyan">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">Formación continua</p>
                    <p className="text-[11px] text-white/60">Cursos para todas las edades</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -top-5 left-5 hidden rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:block">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-cyan" />
            Joven Club · Cuba
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
