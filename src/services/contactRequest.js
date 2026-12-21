const CONTACT_REQUEST_EVENT = 'jovenclub:contact-request'

export function requestContact(subject) {
  if (typeof window === 'undefined' || !subject) return
  window.dispatchEvent(new CustomEvent(CONTACT_REQUEST_EVENT, { detail: { subject } }))
}

export function onContactRequest(handler) {
  if (typeof window === 'undefined') return () => {}

  const listener = (event) => handler(event.detail?.subject ?? '')
  window.addEventListener(CONTACT_REQUEST_EVENT, listener)

  return () => window.removeEventListener(CONTACT_REQUEST_EVENT, listener)
}
