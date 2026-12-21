import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const courses = [
  {
    icon: 'laptop',
    tag: 'Nivel inicial',
    title: 'Informática esencial',
    description: 'Manejo de computadoras, sistema operativo, Internet y herramientas digitales básicas para la vida cotidiana.',
    hours: '40 h',
  },
  {
    icon: 'code',
    tag: 'Programación',
    title: 'Desarrollo web desde cero',
    description: 'HTML, CSS y JavaScript con proyectos prácticos que permiten crear las primeras páginas profesionales.',
    hours: '60 h',
    featured: true,
  },
  {
    icon: 'sparkles',
    tag: 'Tecnología aplicada',
    title: 'Productividad digital',
    description: 'Uso estratégico de herramientas ofimáticas, servicios en línea y buenas prácticas para trabajar mejor.',
    hours: '30 h',
  },
]

function Training() {
  return (
    <section id="formacion" className="bg-navy py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            light
            eyebrow="Formación"
            title="Aprende tecnología con un enfoque práctico"
            description="Nuestros programas de capacitación combinan fundamentos claros, ejercicios reales y acompañamiento para que cada participante avance a su ritmo."
          >
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan px-6 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3fd0ef]"
              >
                Consultar oferta formativa
                <Icon name="arrow" className="h-4 w-4" />
              </a>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-sm font-medium text-white/70">
                <Icon name="clock" className="h-4 w-4 text-cyan" />
                Nuevas cohortes periódicamente
              </span>
            </div>
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2">
            {courses.map((course, index) => (
              <Reveal
                as="article"
                key={course.title}
                className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 ${
                  course.featured
                    ? 'border-cyan/30 bg-white/[0.08] shadow-xl shadow-cyan/5 sm:col-span-2'
                    : 'border-white/10 bg-white/[0.04]'
                }`}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                {course.featured && (
                  <span className="absolute top-5 right-5 rounded-full bg-cyan/15 px-3 py-1 text-[10px] font-bold tracking-widest text-cyan uppercase">
                    Destacado
                  </span>
                )}
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
                  <Icon name={course.icon} className="h-5 w-5" />
                </div>
                <p className="mt-5 text-[11px] font-semibold tracking-widest text-cyan/80 uppercase">{course.tag}</p>
                <h3 className={`mt-2 font-bold text-white ${course.featured ? 'text-xl' : 'text-lg'}`}>{course.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{course.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs font-medium text-white/50">{course.hours} de formación</span>
                  <Icon name="arrow" className="h-4 w-4 text-cyan transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Training
