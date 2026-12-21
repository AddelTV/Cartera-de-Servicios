import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TrainingCard from './TrainingCard'

const courses = [
  {
    icon: 'laptop',
    tag: 'Nivel inicial',
    title: 'Informática esencial',
    description: 'Computadoras, sistema operativo, Internet y herramientas digitales básicas.',
    hours: '40 h',
  },
  {
    icon: 'code',
    tag: 'Programación',
    title: 'Desarrollo web desde cero',
    description: 'HTML, CSS y JavaScript con proyectos prácticos.',
    hours: '60 h',
    featured: true,
  },
  {
    icon: 'sparkles',
    tag: 'Tecnología aplicada',
    title: 'Productividad digital',
    description: 'Herramientas ofimáticas, servicios en línea y buenas prácticas.',
    hours: '30 h',
  },
]

function Training() {
  const scrollTo = (event) => {
    event.preventDefault()
    document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="formacion" className="relative overflow-hidden bg-navy py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(25,188,224,0.10),transparent_38%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            light
            eyebrow="Formación"
            title="Aprende tecnología con un enfoque práctico"
            description="Cursos con ejercicios reales y acompañamiento para avanzar a tu ritmo."
          />

          <Reveal className="flex shrink-0 flex-wrap gap-3">
            <a
              href="#contacto"
              onClick={scrollTo}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan px-6 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3fd0ef]"
            >
              Consultar oferta formativa
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3.5 text-sm font-medium text-white/70">
              <Icon name="clock" className="h-4 w-4 text-cyan" />
              Cohortes periódicas
            </span>
          </Reveal>
        </div>

        <div className="mt-9 md:mt-11">
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {courses.map((course, index) => (
              <Reveal
                key={course.title}
                className="h-full min-w-[17rem] snap-center md:min-w-0"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <TrainingCard course={course} index={index} featured={course.featured} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Training
