# Catálogo interactivo de servicios

El catálogo separa datos, lógica y presentación:

- `src/data/services.js`: categorías, tamaño de página y registros de servicios.
- `src/services/catalogService.js`: normalización, búsqueda, filtrado y paginación.
- `src/components/`: tarjetas, buscador, filtros, paginación, drawer y sección.

## Añadir un servicio

Agrega un objeto a `services` en `src/data/services.js`:

```js
{
  id: 'identificador-unico',
  name: 'Nombre del servicio',
  category: 'soporte',
  shortDescription: 'Descripción breve para la tarjeta.',
  fullDescription: 'Descripción completa para el panel lateral.',
  icon: 'laptop',
  features: ['Prestación 1', 'Prestación 2'],
  requirements: ['Requisito 1'],
  modality: 'Presencial / remoto',
  keywords: ['palabra1', 'palabra2'],
  featured: false,
  demo: true,
}
```

Campos principales:

| Campo | Uso |
| --- | --- |
| `id` | Identificador estable y único. |
| `name` | Nombre visible y resultado de búsqueda. |
| `category` | Coincide con un `id` de `serviceCategories`. |
| `shortDescription` / `fullDescription` | Texto de tarjeta y de detalle. |
| `icon` | Nombre de un icono disponible en `src/components/Icon.jsx`. |
| `features` / `requirements` | Listas del panel lateral. |
| `modality` | Modalidad de prestación. |
| `keywords` | Términos adicionales de búsqueda. |
| `featured` | Incluye el servicio en la fila de destacados. |
| `demo` | Marca el registro como ejemplo en la interfaz. |

## Añadir una categoría

Agrega un objeto a `serviceCategories`:

```js
{ id: 'nueva-categoria', label: 'Nueva categoría' }
```

El filtro y la búsqueda por nombre de categoría se generan automáticamente.

## Búsqueda y paginación

- La búsqueda ignora mayúsculas y acentos.
- Busca en nombre, descripciones, categoría, palabras clave y prestaciones.
- Los términos se combinan: todos deben aparecer en algún campo del servicio.
- La búsqueda y los filtros se combinan.
- Cambiar búsqueda, categoría o cantidad por página vuelve a la página 1.
- El tamaño de página inicial se define con `DEFAULT_PAGE_SIZE`.

Los registros actuales son de demostración (`demo: true`) y deben sustituirse por el catálogo oficial cuando esté disponible.
