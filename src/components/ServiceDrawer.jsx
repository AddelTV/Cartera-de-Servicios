import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { requestContact } from '../services/contactRequest'
import Icon from './Icon'

const CLOSE_DELAY = 200
const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

function DetailList({ title, items, icon }) {
  if (!items?.length) return null

  return (
    <section className="mt-6">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e8f7fb] text-tech">
          <Icon name={icon} className="h-4 w-4" />
        </span>
        <h3 className="text-xs font-bold tracking-wide text-navy uppercase">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600">
            <Icon name="check" className="mt-1.5 h-3.5 w-3.5 shrink-0 text-cyan" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function ServiceDrawer({ service, categoryLabel, onClose }) {
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const closeTimerRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const skipFocusRestoreRef = useRef(false)
  const closingRef = useRef(false)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const requestClose = useCallback(() => {
    if (closingRef.current) return

    closingRef.current = true
    setClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      onCloseRef.current()
    }, CLOSE_DELAY)
  }, [])

  useEffect(() => {
    previousFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (element) => element.getClientRects().length > 0,
      )

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (!panelRef.current.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(closeTimerRef.current)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow

      if (!skipFocusRestoreRef.current && previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [requestClose])

  if (!service) return null

  const titleId = `service-drawer-title-${service.id}`
  const descriptionId = `service-drawer-description-${service.id}`

  const handleConsult = () => {
    skipFocusRestoreRef.current = true
    requestContact(`Consulta sobre ${service.name}`)
    requestClose()
  }

  return createPortal(
    <div className="fixed inset-0 z-[80] flex justify-end">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Cerrar detalles del servicio"
        onClick={requestClose}
        className={`absolute inset-0 cursor-default bg-navy/60 backdrop-blur-[2px] ${
          closing ? 'drawer-overlay drawer-overlay--closing' : 'drawer-overlay'
        }`}
      />

      <aside
        ref={panelRef}
        data-service-drawer
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={`relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl shadow-black/30 ${
          closing ? 'drawer-panel drawer-panel--closing' : 'drawer-panel'
        }`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-slate-100 p-5">
          <div className="flex min-w-0 gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8f7fb] text-tech">
              <Icon name={service.icon} className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-widest text-cyan uppercase">{categoryLabel}</p>
              <h2 id={titleId} className="mt-1 text-lg leading-snug font-bold text-navy">
                {service.name}
              </h2>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            aria-label="Cerrar panel de detalles"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-cyan/40 hover:bg-light hover:text-tech focus:outline-none focus:ring-4 focus:ring-cyan/10"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          {service.demo && (
            <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold tracking-wide text-amber-700 uppercase">
              Servicio de ejemplo
            </span>
          )}

          <p id={descriptionId} className="mt-4 text-sm leading-7 text-slate-600">
            {service.fullDescription}
          </p>

          <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-100 bg-light/70 px-4 py-3">
            <Icon name="clock" className="h-4 w-4 shrink-0 text-tech" />
            <div>
              <p className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">Modalidad</p>
              <p className="mt-0.5 text-sm font-semibold text-navy">{service.modality}</p>
            </div>
          </div>

          <DetailList title="Características y prestaciones" items={service.features} icon="sparkles" />
          <DetailList title="Requisitos" items={service.requirements} icon="check" />

          <section className="mt-6 rounded-xl border border-cyan/15 bg-[#e8f7fb]/70 p-4">
            <h3 className="text-xs font-bold tracking-wide text-tech uppercase">Información adicional</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {service.demo
                ? 'Este registro forma parte de un catálogo de demostración. Sustitúyelo por la información oficial antes de publicarlo.'
                : 'Consulta disponibilidad, horarios y condiciones con la unidad correspondiente.'}
            </p>
          </section>
        </div>

        <footer className="border-t border-slate-100 bg-white p-5">
          <button
            type="button"
            onClick={handleConsult}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tech px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-tech/20 transition hover:bg-[#056b94] focus:outline-none focus:ring-4 focus:ring-cyan/15"
          >
            Consultar este servicio
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </footer>
      </aside>
    </div>,
    document.body,
  )
}

export default ServiceDrawer
