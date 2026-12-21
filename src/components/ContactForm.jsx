import { useEffect, useRef, useState } from 'react'
import { onContactRequest } from '../services/contactRequest'
import { sendContactMessage } from '../services/contactService'
import { validateContact } from '../utils/validateContact'
import Icon from './Icon'

const emptyValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

function inputClass(hasError) {
  return `w-full rounded-xl border px-4 py-3 text-sm text-navy outline-none transition placeholder:text-slate-400 focus:ring-4 focus:ring-cyan/10 ${
    hasError
      ? 'border-red-300 bg-red-50/40 focus:border-red-400 focus:bg-white'
      : 'border-slate-200 bg-light/60 focus:border-cyan focus:bg-white'
  }`
}

function FormField({ id, label, error, optional = false, textarea = false, className = '', ...inputProps }) {
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-xs font-bold tracking-wide text-slate-500 uppercase">
        {label}
        {optional && <span className="ml-1 font-medium normal-case text-slate-400">(opcional)</span>}
      </label>

      {textarea ? (
        <textarea
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${inputClass(Boolean(error))} min-h-[118px] resize-none`}
          {...inputProps}
        />
      ) : (
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={inputClass(Boolean(error))}
          {...inputProps}
        />
      )}

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
          <Icon name="alert" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

function ContactForm() {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const formRef = useRef(null)
  const focusTimerRef = useRef(null)

  useEffect(() => {
    const unsubscribe = onContactRequest((subject) => {
      if (!subject) return

      setValues((current) => ({ ...current, subject }))
      setErrors({})
      setStatus('idle')
      setFeedback('')

      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      formRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })

      window.clearTimeout(focusTimerRef.current)
      focusTimerRef.current = window.setTimeout(() => {
        formRef.current?.querySelector('#contact-fullName')?.focus({ preventScroll: true })
      }, 260)
    })

    return () => {
      unsubscribe()
      window.clearTimeout(focusTimerRef.current)
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => (current[name] ? { ...current, [name]: '' } : current))

    if (status !== 'sending') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    const nextErrors = validateContact(values)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('idle')
      setFeedback('')
      formRef.current?.querySelector(`#contact-${Object.keys(nextErrors)[0]}`)?.focus()
      return
    }

    setStatus('sending')
    setFeedback('')

    try {
      await sendContactMessage({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      })

      setStatus('success')
      setFeedback('Tu consulta fue enviada correctamente.')
      setValues(emptyValues)
    } catch (error) {
      setStatus('error')
      setFeedback(error.message || 'No se pudo enviar la consulta. Inténtalo de nuevo.')
    }
  }

  return (
    <form
      ref={formRef}
      data-contact-form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === 'sending'}
      className="grid gap-4 sm:grid-cols-2"
    >
      <div className="mb-1 sm:col-span-2">
        <h3 className="text-xl font-bold text-navy">Envíanos un mensaje</h3>
        <p className="mt-1 text-xs text-slate-500">Completa los campos y te responderemos por correo.</p>
      </div>

      <FormField
        id="contact-fullName"
        name="fullName"
        label="Nombre completo"
        placeholder="Tu nombre"
        value={values.fullName}
        onChange={handleChange}
        error={errors.fullName}
        autoComplete="name"
      />

      <FormField
        id="contact-email"
        name="email"
        label="Correo electrónico"
        type="email"
        placeholder="tucorreo@ejemplo.com"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        autoComplete="email"
      />

      <FormField
        id="contact-phone"
        name="phone"
        label="Teléfono"
        optional
        type="tel"
        placeholder="+53 0000 0000"
        value={values.phone}
        onChange={handleChange}
        error={errors.phone}
        autoComplete="tel"
        className="sm:col-span-2"
      />

      <FormField
        id="contact-subject"
        name="subject"
        label="Asunto"
        placeholder="¿En qué podemos ayudarte?"
        value={values.subject}
        onChange={handleChange}
        error={errors.subject}
        className="sm:col-span-2"
      />

      <FormField
        id="contact-message"
        name="message"
        label="Mensaje"
        placeholder="Escribe aquí tu mensaje..."
        value={values.message}
        onChange={handleChange}
        error={errors.message}
        textarea
        className="sm:col-span-2"
      />

      <div className="sm:col-span-2" aria-live="polite">
        {status === 'sending' && (
          <p role="status" className="mb-3 flex items-center gap-2 text-sm font-medium text-tech">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-tech/25 border-t-tech" />
            Enviando consulta…
          </p>
        )}

        {status === 'success' && (
          <p role="status" className="mb-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            <Icon name="check" className="h-4 w-4" />
            {feedback}
          </p>
        )}

        {status === 'error' && (
          <p role="alert" className="mb-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
            {feedback}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tech px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-tech/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#056b94] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === 'sending' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Enviando…
            </>
          ) : (
            <>
              Enviar mensaje
              <Icon name="send" className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}

export default ContactForm
