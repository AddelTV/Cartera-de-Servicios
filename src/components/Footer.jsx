import logo from '../assets/logo.png'
import Icon from './Icon'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Formación', href: '#formacion' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Noticias', href: '#noticias' },
  { label: 'Contacto', href: '#contacto' },
]

const social = [
  { name: 'Facebook', icon: 'facebook' },
  { name: 'Instagram', icon: 'instagram' },
  { name: 'YouTube', icon: 'youtube' },
]

function Footer() {
  const scrollTo = (event, href) => {
    event.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0b1929] pt-13 pb-6 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-9 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="inline-flex h-10 items-center rounded-xl bg-white/95 px-2.5 ring-1 ring-white/20">
              <img src={logo} alt="Joven Club" className="h-8 w-auto max-w-[8rem] object-contain" />
            </span>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/55">
              Acercamos la formación, los servicios y la innovación tecnológica a cada comunidad.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {social.map((item) => (
                <a
                  key={item.name}
                  href="#contacto"
                  onClick={(e) => scrollTo(e, '#contacto')}
                  aria-label={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:border-cyan/40 hover:bg-cyan/10 hover:text-cyan"
                >
                  <Icon name={item.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wide uppercase">Navegación</h3>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-sm text-white/55 transition hover:text-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wide uppercase">Contacto</h3>
            <ul className="space-y-3 text-sm text-white/55">
              <li className="flex gap-3">
                <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                +53 0000 0000
              </li>
              <li className="flex gap-3">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                contacto@ejemplo.jovenclub.cu
              </li>
              <li className="flex gap-3">
                <Icon name="map" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                Dirección de ejemplo, ciudad
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Joven Club de Computación y Electrónica. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
