const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(values) {
  const errors = {}

  if (!values.fullName?.trim()) {
    errors.fullName = 'Escribe tu nombre completo.'
  }

  if (!values.email?.trim()) {
    errors.email = 'Escribe tu correo electrónico.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Escribe un correo electrónico válido.'
  }

  if (!values.subject?.trim()) {
    errors.subject = 'Escribe un asunto.'
  }

  if (!values.message?.trim()) {
    errors.message = 'Escribe tu mensaje.'
  }

  return errors
}
