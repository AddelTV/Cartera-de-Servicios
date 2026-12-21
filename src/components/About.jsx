import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const aboutImage = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85'

const pillars = [
  {
    icon: 'graduation',
    title: 'Alfabetización tecnológica',
    text: 'Enseñamos a usar la tecnología con confianza, desde los primeros pasos hasta aplicaciones avanzadas.',
  },
  {
    icon: 'users',
    title: 'Cercanía con la comunidad',
    text: 'Trabajamos en espacios accesibles donde estudiantes, familias y trabajadores encuentran apoyo.',
  },
]

function About() {
  return (
    <section id="nosotros" className="overflow-hidden bg-white py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className="relative">
          <div className="absolute -top-6 -left-6 h-32 w-32 rounded-3xl bg-cyan/10" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-navy/10">
            <img
              src={aboutImage}
              alt="Personas aprendiendo juntas con computadoras en un espacio de formación"
              className="h-[380px] w-full object-cover sm:h-[480px]"
              loading="lazy"
            />
            <div className="absolute right-6 bottom-6 left-6 flex items-center justify-between rounded-2xl border border-white/20 bg-navy/90 px-5 py-4 text-white shadow-xl backdrop-blur-md">
              <div>
                <p className="text-2xl font-bold text-cyan">+15</p>
                <p className="text-[11px] font-medium tracking-wide text-white/60 uppercase">Años acompañando</p>
              </div>
              <div className="h-10 w-px bg-white/15" />
              <div>
                <p className="text-2xl font-bold text-cyan">100%</p>
                <p className="text-[11px] font-medium tracking-wide text-white/60 uppercase">Enfoque comunitario</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Sobre nosotros"
            title="Tecnología que se comparte es tecnología que transforma"
            description="Somos una institución dedicada a acercar la informática y la electrónica a todas las personas. Nuestra misión es reducir brechas, formar capacidades y abrir nuevas oportunidades a través del conocimiento digital."
          />

          <div className="mt-10 space-y-5">
            {pillars.map((pillar) => (
              <Reveal key={pillar.title} className="flex gap-4 rounded-2xl border border-slate-100 bg-light/70 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-tech shadow-sm">
                  <Icon name={pillar.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-navy">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex items-center gap-3 border-l-4 border-cyan pl-5">
            <p className="text-sm leading-7 text-slate-600 italic">
              &ldquo;Creemos en una comunidad donde aprender tecnología sea posible, cercano y útil para todos.&rdquo;
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
