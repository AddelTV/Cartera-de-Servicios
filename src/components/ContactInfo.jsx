import { contactDetails, socialLinks } from '../data/contact'
import Icon from './Icon'
import Reveal from './Reveal'

function ContactInfo() {
  const channels = [
    { icon: 'map', label: 'Dirección', value: contactDetails.address },
    {
      icon: 'phone',
      label: 'Teléfono',
      value: contactDetails.phone,
      href: `tel:${contactDetails.phone.replace(/[^\d+]/g, '')}`,
    },
    {
      icon: 'mail',
      label: 'Correo electrónico',
      value: contactDetails.email,
      href: `mailto:${contactDetails.email}`,
    },
  ]

  return (
    <Reveal className="space-y-4">
      <div className="rounded-2xl bg-navy p-5 text-white shadow-lg shadow-navy/10">
        <p className="text-[10px] font-bold tracking-widest text-cyan uppercase">Institución</p>
        <p className="mt-2 text-lg leading-snug font-bold">{contactDetails.institution}</p>
        <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-amber-200/90">
          <Icon name="alert" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {contactDetails.note}
        </p>
      </div>

      {channels.map((item) => (
        <div
          key={item.label}
          className="flex gap-4 rounded-2xl border border-slate-100 bg-light/70 p-5 transition-colors duration-300 hover:border-cyan/40"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-tech shadow-sm">
            <Icon name={item.icon} className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wide text-slate-400 uppercase">{item.label}</p>
            {item.href ? (
              <a
                href={item.href}
                className="mt-1 block break-words font-semibold text-navy transition hover:text-tech"
              >
                {item.value}
              </a>
            ) : (
              <p className="mt-1 font-semibold text-navy">{item.value}</p>
            )}
          </div>
        </div>
      ))}

      <div className="rounded-2xl border border-slate-100 bg-light/70 p-5">
        <p className="text-xs font-bold tracking-wide text-slate-400 uppercase">Redes sociales</p>
        <div className="mt-3 flex gap-3">
          {socialLinks.map((link) => {
            const pending = link.configured === false

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={pending ? (event) => event.preventDefault() : undefined}
                aria-label={pending ? `${link.name}, enlace pendiente de configurar` : link.name}
                title={pending ? 'Enlace pendiente de configurar' : link.name}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-cyan/40 hover:text-tech"
              >
                <Icon name={link.icon} className="h-4 w-4" />
              </a>
            )
          })}
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-2xl bg-navy p-5 text-white">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
          <Icon name="clock" className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold">Horario de atención</p>
          <p className="text-xs text-white/60">{contactDetails.hours}</p>
        </div>
      </div>
    </Reveal>
  )
}

export default ContactInfo
