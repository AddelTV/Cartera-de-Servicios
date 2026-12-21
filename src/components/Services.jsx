import { useMemo, useState } from 'react'
import { DEFAULT_PAGE_SIZE, serviceCategories, services } from '../data/services'
import { filterServices, getCategoryLabel, paginate } from '../services/catalogService'
import CategoryFilters from './CategoryFilters'
import Icon from './Icon'
import Pagination from './Pagination'
import Reveal from './Reveal'
import SearchBar from './SearchBar'
import SectionHeading from './SectionHeading'
import ServiceCard from './ServiceCard'
import ServiceDrawer from './ServiceDrawer'

const PAGE_SIZE_OPTIONS = [...new Set([DEFAULT_PAGE_SIZE, 9, 12])].sort((a, b) => a - b)
const featuredServices = services.filter((service) => service.featured).slice(0, 3)

function Services() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [page, setPage] = useState(1)
  const [activeService, setActiveService] = useState(null)

  const filteredServices = useMemo(
    () => filterServices(services, query, category, serviceCategories),
    [query, category],
  )

  const pagination = useMemo(
    () => paginate(filteredServices, page, pageSize),
    [filteredServices, page, pageSize],
  )

  const { items, page: currentPage, totalPages, total } = pagination
  const firstResult = total === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const lastResult = Math.min(currentPage * pageSize, total)

  const handleQueryChange = (value) => {
    setQuery(value)
    setPage(1)
  }

  const handleCategoryChange = (value) => {
    setCategory(value)
    setPage(1)
  }

  const handlePageSizeChange = (event) => {
    setPageSize(Number(event.target.value))
    setPage(1)
  }

  const handlePageChange = (nextPage) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages))
  }

  const resetCatalog = () => {
    setQuery('')
    setCategory('all')
    setPage(1)
  }

  const closeDrawer = () => setActiveService(null)

  return (
    <section id="servicios" className="relative overflow-hidden bg-light py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-tech/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Nuestros servicios"
            title="Todo lo que necesitas para estar conectado"
            description="Asistencia, formación y soluciones para tu día a día."
          />
          <Reveal className="shrink-0">
            <a
              href="#contacto"
              onClick={(event) => {
                event.preventDefault()
                document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-tech transition hover:gap-3 hover:text-[#056b94]"
            >
              Consultar disponibilidad
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-8">
          <div className="flex items-center gap-3">
            <p className="text-[11px] font-bold tracking-[0.18em] text-tech uppercase">Destacados</p>
            <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
          </div>

          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => (
              <Reveal
                key={service.id}
                className="h-full"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <ServiceCard
                  service={service}
                  categoryLabel={getCategoryLabel(serviceCategories, service.category)}
                  onSelect={setActiveService}
                  featured
                />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <p className="text-[11px] font-bold tracking-[0.18em] text-tech uppercase">Catálogo completo</p>
          <p className="mt-1 text-sm text-slate-500">Busca, filtra y consulta los detalles de cada servicio.</p>

          <div data-service-catalog className="mt-4 rounded-3xl border border-slate-100 bg-white/80 p-4 shadow-sm sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <SearchBar value={query} onChange={handleQueryChange} />

              <label className="flex shrink-0 items-center gap-2 text-xs font-semibold text-slate-500">
                Mostrar
                <select
                  value={pageSize}
                  onChange={handlePageSizeChange}
                  aria-label="Cantidad de servicios por página"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-navy outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/10"
                >
                  {PAGE_SIZE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 lg:flex-row lg:items-center lg:justify-between">
              <CategoryFilters categories={serviceCategories} active={category} onChange={handleCategoryChange} />
              <p aria-live="polite" className="shrink-0 text-xs font-medium text-slate-500">
                <span className="font-bold text-navy">{total}</span> {total === 1 ? 'servicio' : 'servicios'}
              </p>
            </div>

            {total === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-light/60 px-5 py-10 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-tech shadow-sm">
                  <Icon name="search" className="h-5 w-5" />
                </div>
                <p className="mt-3 font-bold text-navy">No encontramos servicios con esos criterios</p>
                <p className="mt-1 text-sm text-slate-500">Prueba con otra palabra o selecciona “Todos”.</p>
                <button
                  type="button"
                  onClick={resetCatalog}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-tech px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#056b94]"
                >
                  Limpiar búsqueda y filtros
                  <Icon name="close" className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((service, index) => (
                    <Reveal
                      key={service.id}
                      className="h-full"
                      style={{ transitionDelay: `${index * 40}ms` }}
                    >
                      <ServiceCard
                        service={service}
                        categoryLabel={getCategoryLabel(serviceCategories, service.category)}
                        onSelect={setActiveService}
                      />
                    </Reveal>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 lg:flex-row lg:items-center lg:justify-between">
                  <p className="text-center text-xs font-medium text-slate-500 lg:text-left">
                    Mostrando <span className="font-bold text-navy">{firstResult}–{lastResult}</span> de{' '}
                    <span className="font-bold text-navy">{total}</span>
                  </p>
                  <Pagination page={currentPage} totalPages={totalPages} onChange={handlePageChange} />
                </div>
              </>
            )}

            <p className="mt-4 text-[11px] leading-5 text-slate-400">
              Catálogo de demostración: los servicios y categorías están preparados para sustituirse por el listado oficial.
            </p>
          </div>
        </div>
      </div>

      {activeService && (
        <ServiceDrawer
          service={activeService}
          categoryLabel={getCategoryLabel(serviceCategories, activeService.category)}
          onClose={closeDrawer}
        />
      )}
    </section>
  )
}

export default Services
