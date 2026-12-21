import Icon from './Icon'

function ServiceCard({ service, categoryLabel, onSelect, featured = false }) {
  return (
    <article
      data-service-card={service.id}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 ${
        featured
          ? 'border-cyan/30 bg-white shadow-md shadow-navy/5'
          : 'border-slate-200/80 bg-white shadow-sm hover:border-cyan/40'
      }`}
    >
      <div className="absolute top-0 left-0 h-1 w-0 bg-cyan transition-all duration-300 group-hover:w-full" />

      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f7fb] text-tech transition-colors duration-300 group-hover:bg-cyan group-hover:text-white">
          <Icon name={service.icon} className="h-5 w-5" />
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="rounded-full bg-light px-2.5 py-1 text-[10px] font-semibold tracking-wide text-tech uppercase">
            {categoryLabel}
          </span>
          {service.demo && (
            <span className="text-[9px] font-bold tracking-wide text-amber-600 uppercase">Ejemplo</span>
          )}
        </div>
      </div>

      <h3 className="text-base font-bold leading-snug text-navy">{service.name}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{service.shortDescription}</p>

      <button
        type="button"
        onClick={() => onSelect(service)}
        aria-label={`Ver detalles de ${service.name}`}
        className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-tech transition-all duration-300 hover:gap-3 hover:text-[#056b94]"
      >
        Ver detalles
        <Icon name="arrow" className="h-4 w-4" />
      </button>
    </article>
  )
}

export default ServiceCard
