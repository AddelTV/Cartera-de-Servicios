import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const aboutImage = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=75'

const pillars = [
  {
    icon: 'graduation',
    title: 'Alfabetización tecnológica',
    text: 'Usar la tecnología con confianza, desde los primeros pasos hasta aplicaciones avanzadas.',
  },
  {
    icon: 'users',
    title: 'Cercanía con la comunidad',
    text: 'Espacios accesibles donde estudiantes, familias y trabajadores encuentran apoyo.',
  },
]

function About() {
  return (
    <section id="nosotros" className="overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-11 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative">
          <div className="absolute -top-6 -left-6 h-32 w-32 rounded-3xl bg-cyan/10" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-navy/10">
            <img
              src={aboutImage}
              alt="Personas aprendiendo juntas con computadoras"
              className="h-[300px] w-full object-cover sm:h-[420px]"
              loading="lazy"
            />
            <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between rounded-2xl border border-white/20 bg-navy/90 px-5 py-4 text-white shadow-xl backdrop-blur-md">
              <div>
                <p className="text-lg font-bold text-cyan">Formación</p>
                <p className="text-[10px] font-medium tracking-wide text-white/60 uppercase">Todas las edades</p>
              </div>
              <div className="h-9 w-px bg-white/15" />
              <div>
                <p className="text-lg font-bold text-cyan">Comunidad</p>
                <p className="text-[10px] font-medium tracking-wide text-white/60 uppercase">Cercanía y apoyo</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Sobre nosotros"
            title="Tecnología que se comparte transforma"
            description="Acercamos la informática y la electrónica a todas las personas, reduciendo brechas y creando oportunidades digitales."
          />

          <div className="mt-4 space-y-4">
            {pillars.map((pillar) => (
              <Reveal key={pillar.title} className="flex gap-4 rounded-2xl border border-slate-100 bg-light/70 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-tech shadow-sm">
                  <Icon name={pillar.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-navy">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-4 border-l-4 border-cyan pl-5">
            <p className="text-sm leading-6 text-slate-600">
              Aprender tecnología debe ser posible, cercano y útil para todos.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
