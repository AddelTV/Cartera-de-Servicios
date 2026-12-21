function getPageItems(page, totalPages) {
  const visible = []

  for (let number = 1; number <= totalPages; number += 1) {
    if (number === 1 || number === totalPages || Math.abs(number - page) <= 1) {
      visible.push(number)
    }
  }

  return visible.reduce((items, number, index) => {
    const previous = visible[index - 1]

    if (previous && number - previous > 1) {
      if (number - previous === 2) {
        items.push(previous + 1)
      } else {
        items.push(`ellipsis-${number}`)
      }
    }

    items.push(number)
    return items
  }, [])
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const buttonClass =
    'inline-flex h-9 items-center justify-center rounded-lg border px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <nav
      aria-label="Paginación de servicios"
      data-service-pagination
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Ir a la página anterior"
        className={`${buttonClass} border-slate-200 bg-white text-slate-600 hover:border-cyan/40 hover:text-tech`}
      >
        Anterior
      </button>

      <div className="flex items-center gap-1">
        {getPageItems(page, totalPages).map((item) =>
          typeof item === 'number' ? (
            <button
              key={item}
              type="button"
              onClick={() => onChange(item)}
              aria-current={item === page ? 'page' : undefined}
              aria-label={`Ir a la página ${item}`}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition ${
                item === page
                  ? 'bg-tech text-white shadow-sm shadow-tech/20'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-cyan/40 hover:text-tech'
              }`}
            >
              {item}
            </button>
          ) : (
            <span key={item} aria-hidden="true" className="flex h-9 w-6 items-center justify-center text-slate-400">
              …
            </span>
          ),
        )}
      </div>

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Ir a la página siguiente"
        className={`${buttonClass} border-slate-200 bg-white text-slate-600 hover:border-cyan/40 hover:text-tech`}
      >
        Siguiente
      </button>

      <span className="w-full text-center text-[11px] font-medium text-slate-500 sm:w-auto sm:pl-2">
        Página {page} de {totalPages}
      </span>
    </nav>
  )
}

export default Pagination
