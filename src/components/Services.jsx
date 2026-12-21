import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const services = [
  {
    icon: 'laptop',
    title: 'Asistencia informática',
    description: 'Diagnóstico y solución de problemas de hardware, software y redes para mantener tu equipo funcionando.',
  },
  {
    icon: 'graduation',
    title: 'Cursos de informática',
    description: 'Formación práctica desde niveles básicos hasta competencias digitales avanzadas, con acompañamiento.',
  },
  {
    icon: 'code',
    title: 'Soluciones digitales',
    description: 'Diseño y desarrollo de páginas web y herramientas digitales adaptadas a necesidades reales.',
  },
  {
    icon: 'printer',
    title: 'Impresión y digitalización',
    description: 'Impresión, copiado, escaneo y conversión de documentos con calidad y tiempos ágiles.',
  },
  {
    icon: 'users',
    title: 'Capacitación tecnológica',
    description: 'Talleres para estudiantes, trabajadores y comunidades que desean incorporar la tecnología a su día a día.',
  },
  {
    icon: 'layers',
    title: 'Otros servicios tecnológicos',
    description: 'Instalación, configuración, mantenimiento y orientación personalizada en cada una de nuestras unidades.',
  },
]

function Services() {
  return (
    <section id="servicios" className="relative overflow-hidden bg-light py-24 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-tech/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Nuestros servicios"
            title="Todo lo que necesitas para estar conectado"
            description="Un portafolio de servicios pensado para acompañar el aprendizaje, el trabajo y la innovación en tu comunidad."
          />
          <Reveal className="shrink-0">
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-tech transition hover:gap-3 hover:text-[#056b94]"
            >
              Consultar disponibilidad
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              as="article"
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/40 hover:shadow-xl hover:shadow-navy/10"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="absolute top-0 left-0 h-1 w-0 bg-cyan transition-all duration-300 group-hover:w-full" />
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f7fb] text-tech transition-colors duration-300 group-hover:bg-cyan group-hover:text-white">
                <Icon name={service.icon} className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-navy">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold tracking-wide text-tech uppercase opacity-0 transition-all duration-300 group-hover:opacity-100">
                Más información
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
