import ContactForm from './ContactForm'
import ContactInfo from './ContactInfo'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function Contact() {
  return (
    <section id="contacto" className="relative overflow-hidden bg-white py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-40 h-[32rem] w-[32rem] rounded-full bg-cyan/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Contacto"
          title="Hablemos de cómo podemos ayudarte"
          description="Datos configurables. Escríbenos para consultar cursos, servicios y disponibilidad."
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <ContactInfo />

          <Reveal className="h-full rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-navy/5 sm:p-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
