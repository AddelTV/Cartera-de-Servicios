const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

export async function sendContactMessage(payload) {
  if (!endpoint) {
    throw new Error(
      'El envío no está disponible todavía. Configura VITE_CONTACT_ENDPOINT para conectar el formulario con una API.',
    )
  }

  let response

  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('No se pudo conectar con el servicio de envío. Inténtalo de nuevo.')
  }

  if (!response.ok) {
    let detail

    try {
      const data = await response.json()
      detail = data?.message
    } catch {
      detail = ''
    }

    throw new Error(detail || `No se pudo enviar la consulta. Código ${response.status}.`)
  }

  return true
}
