function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-navy text-brand-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-brand-cyan/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-16 sm:px-10 lg:px-12">
        <section className="w-full">
          <p className="inline-flex items-center rounded-full border border-brand-cyan/30 bg-white/5 px-4 py-2 text-sm font-medium tracking-wide text-brand-cyan">
            Joven Club de Computación y Electrónica
          </p>

          <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-brand-white sm:text-5xl lg:text-6xl">
            Tecnología que impulsa{' '}
            <span className="text-brand-cyan">aprendizaje y servicios</span> para tu comunidad.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-brand-light/80 sm:text-lg">
            Estamos construyendo una nueva experiencia web moderna, clara y adaptable para
            acercarte a los servicios de Joven Club con una imagen profesional.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="inline-flex items-center justify-center rounded-lg bg-brand-cyan px-6 py-3 text-sm font-semibold text-brand-navy shadow-lg shadow-brand-cyan/20">
              Base del proyecto lista
            </div>
            <p className="text-sm text-brand-light/70">
              React + Vite + Tailwind CSS configurados correctamente.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Moderno', text: 'Interfaz limpia con identidad tecnológica.' },
              { title: 'Responsive', text: 'Pensado primero para móviles y también para escritorio.' },
              { title: 'Profesional', text: 'Base preparada para crecer por secciones.' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <div className="mb-3 h-2 w-10 rounded-full bg-brand-cyan" />
                <h2 className="text-lg font-semibold text-brand-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-brand-light/75">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
