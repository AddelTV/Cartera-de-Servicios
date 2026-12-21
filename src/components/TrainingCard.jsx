import { requestContact } from '../services/contactRequest'
import Icon from './Icon'

function TrainingCard({ course, index, featured = false }) {
  const handleConsult = (event) => {
    event.preventDefault()
    requestContact(`Consulta sobre ${course.title}`)
  }

  return (
    <article
      data-training-card={course.tag}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan/5 ${
        featured
          ? 'border-cyan/30 bg-[#12324a] shadow-lg shadow-cyan/5'
          : 'border-white/10 bg-white/[0.045] hover:border-cyan/40'
      }`}
    >
      <span className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-cyan to-tech transition-all duration-300 group-hover:w-full" />

      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan/15 text-cyan transition-colors duration-300 group-hover:bg-cyan group-hover:text-navy">
          <Icon name={course.icon} className="h-5 w-5" />
          <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-navy text-[9px] font-bold text-cyan ring-1 ring-cyan/40">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className="rounded-full bg-cyan/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-cyan uppercase">
            {course.tag}
          </span>
          {featured && (
            <span className="text-[9px] font-bold tracking-wide text-cyan/70 uppercase">Destacado</span>
          )}
        </div>
      </div>

      <h3 className="text-base font-bold leading-snug text-white">{course.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/60">{course.description}</p>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-4">
        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/50 uppercase">
          {course.hours}
        </span>
        <a
          href="#contacto"
          onClick={handleConsult}
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan transition-all duration-300 hover:gap-3 hover:text-[#3fd0ef]"
        >
          Consultar
          <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    </article>
  )
}

export default TrainingCard
