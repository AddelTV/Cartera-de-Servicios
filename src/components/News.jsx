import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const news = [
  {
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    category: 'Formación',
    title: 'Nuevas rutas de aprendizaje digital',
    summary: 'Contenido de demostración: estructura de un curso práctico para desarrollar habilidades digitales desde cero.',
  },
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    category: 'Desarrollo',
    title: 'Soluciones web para ideas locales',
    summary: 'Contenido de demostración: ejemplo de noticia sobre la creación de herramientas digitales para negocios y proyectos.',
  },
  {
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    category: 'Comunidad',
    title: 'Tecnología más cerca de tu barrio',
    summary: 'Contenido de demostración: espacio reservado para destacar jornadas, talleres y actividades con la comunidad.',
  },
]

function News() {
  return (
    <section id="noticias" className="bg-light py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Noticias y novedades"
            title="Lo que está pasando en Joven Club"
            description="Espacio preparado para publicar actividades, cursos y novedades. Los textos actuales son ejemplos editables."
          />
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-tech/15 bg-white px-4 py-2 text-xs font-semibold text-tech">
              <span className="h-2 w-2 rounded-full bg-cyan" />
              Contenido de demostración
            </span>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {news.map((item, index) => (
            <Reveal
              as="article"
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 rounded-full bg-navy/90 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-cyan uppercase backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold leading-snug text-navy">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{item.summary}</p>
                <a
                  href="#noticias"
                  onClick={(e) => e.preventDefault()}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-tech transition hover:gap-3 hover:text-[#056b94]"
                >
                  Consultar más información
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default News
