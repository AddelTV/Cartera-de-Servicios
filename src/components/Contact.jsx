import { useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const contactInfo = [
  {
    icon: 'phone',
    label: 'Teléfono provisional',
    value: '+53 0000 0000',
    hint: 'Reemplazar con el número oficial de la unidad.',
  },
  {
    icon: 'mail',
    label: 'Correo provisional',
    value: 'contacto@ejemplo.jovenclub.cu',
    hint: 'Reemplazar con el correo institucional.',
  },
  {
    icon: 'map',
    label: 'Dirección provisional',
    value: 'Dirección de ejemplo, ciudad',
    hint: 'Reemplazar con la dirección real.',
  },
]

function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section id="contacto" className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 h-[32rem] w-[32rem] rounded-full bg-cyan/5 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Contacto"
          title="Hablemos de cómo podemos ayudarte"
          description="Escríbenos para consultar cursos, servicios o disponibilidad. Los datos de contacto son provisionales y deben sustituirse por la información oficial."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal className="space-y-4">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="flex gap-4 rounded-2xl border border-slate-100 bg-light/70 p-5 transition-colors duration-300 hover:border-cyan/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-tech shadow-sm">
                  <Icon name={item.icon} className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wide text-slate-400 uppercase">{item.label}</p>
                  <p className="mt-1 font-semibold text-navy">{item.value}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{item.hint}</p>
                </div>
              </div>
            ))}

            <div className="flex items-center gap-3 rounded-2xl bg-navy p-5 text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
                <Icon name="clock" className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Horario de atención</p>
                <p className="text-xs text-white/60">Lunes a viernes · 8:00 – 17:00 (placeholder)</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="rounded-3xl border border-slate-100 bg-white p-7 shadow-xl shadow-navy/5 sm:p-9">
            <div className="mb-7">
              <h3 className="text-xl font-bold text-navy">Envíanos un mensaje</h3>
              <p className="mt-2 text-sm text-slate-500">El formulario es visual; conectar un endpoint es un paso posterior.</p>
            </div>

            {sent && (
              <p className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                <Icon name="check" className="h-4 w-4" />
                Formulario listo para conectar con un servicio real de envío.
              </p>
            )}

            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-bold tracking-wide text-slate-500 uppercase">Nombre</span>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="w-full rounded-xl border border-slate-200 bg-light/60 px-4 py-3.5 text-sm text-navy outline-none transition focus:border-cyan focus:bg-white focus:ring-4 focus:ring-cyan/10"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold tracking-wide text-slate-500 uppercase">Correo</span>
                <input
                  type="email"
                  required
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full rounded-xl border border-slate-200 bg-light/60 px-4 py-3.5 text-sm text-navy outline-none transition focus:border-cyan focus:bg-white focus:ring-4 focus:ring-cyan/10"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs font-bold tracking-wide text-slate-500 uppercase">Asunto</span>
                <input
                  type="text"
                  required
                  placeholder="¿En qué podemos ayudarte?"
                  className="w-full rounded-xl border border-slate-200 bg-light/60 px-4 py-3.5 text-sm text-navy outline-none transition focus:border-cyan focus:bg-white focus:ring-4 focus:ring-cyan/10"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs font-bold tracking-wide text-slate-500 uppercase">Mensaje</span>
                <textarea
                  required
                  rows="5"
                  placeholder="Escribe aquí tu mensaje..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-light/60 px-4 py-3.5 text-sm text-navy outline-none transition focus:border-cyan focus:bg-white focus:ring-4 focus:ring-cyan/10"
                />
              </label>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tech px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-tech/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#056b94] sm:w-auto"
                >
                  Enviar mensaje
                  <Icon name="arrow" className="h-4 w-4" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
