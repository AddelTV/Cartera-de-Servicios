# Configuración del formulario de contacto

El formulario de contacto está desacoplado de la interfaz. El componente visual valida los datos y llama a `src/services/contactService.js`; ese servicio es el único que sabe dónde enviar la consulta.

## 1. Habilitar el envío

1. Copia `.env.example` como `.env`.
2. Define la variable:

```env
VITE_CONTACT_ENDPOINT=https://tu-api.example.com/contacto
```

3. Reinicia el servidor de desarrollo. Vite lee las variables `VITE_*` al iniciar.

Si la variable está vacía, el formulario muestra un error claro y **nunca** muestra una confirmación falsa.

> No coloques tokens, claves privadas ni credenciales en variables `VITE_*`: se incluyen en el bundle público del navegador.

## 2. Contrato del endpoint

El servicio realiza una petición:

```http
POST <VITE_CONTACT_ENDPOINT>
Content-Type: application/json
```

Cuerpo:

```json
{
  "fullName": "Nombre completo",
  "email": "correo@ejemplo.com",
  "phone": "+53 0000 0000",
  "subject": "Consulta sobre Asistencia informática",
  "message": "Texto del mensaje"
}
```

`phone` puede llegar como cadena vacía.

### Respuesta correcta

Cualquier estado HTTP `2xx` se considera éxito. El cuerpo no es necesario.

### Respuesta con error

Para estados `4xx` o `5xx`, el servicio muestra el campo `message` si el backend responde JSON:

```json
{ "message": "No se pudo registrar la consulta." }
```

Si no hay campo `message`, se muestra un error genérico con el código de estado.

## 3. CORS

Si la API está en otro dominio, debe permitir el origen de la landing y el método `POST` desde el navegador. De lo contrario se mostrará el error “No se pudo conectar con el servicio de envío”.

## 4. Proveedor de correo

No se necesita cambiar el formulario para integrar un proveedor. Puedes apuntar `VITE_CONTACT_ENDPOINT` a:

- una API propia que luego envíe el correo;
- una función serverless;
- un endpoint de un proveedor que acepte este JSON.

Si el proveedor exige otro formato, adapta únicamente `src/services/contactService.js`.

## 5. Datos de contacto

Los datos institucionales mostrados en la sección viven en `src/data/contact.js`. Sustituye los valores provisionales por la información oficial cuando esté disponible. Las redes sociales tienen `configured: false`; cambia ese valor y el `href` cuando existan enlaces reales.
