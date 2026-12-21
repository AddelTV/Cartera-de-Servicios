function CategoryFilters({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar servicios por categoría">
      <button
        type="button"
        onClick={() => onChange('all')}
        aria-pressed={active === 'all'}
        className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
          active === 'all'
            ? 'border-tech bg-tech text-white shadow-sm shadow-tech/20'
            : 'border-slate-200 bg-white text-slate-600 hover:border-cyan/40 hover:text-tech'
        }`}
      >
        Todos
      </button>
      {categories.map((category) => {
        const isActive = active === category.id

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onChange(category.id)}
            aria-pressed={isActive}
            className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
              isActive
                ? 'border-tech bg-tech text-white shadow-sm shadow-tech/20'
                : 'border-slate-200 bg-white text-slate-600 hover:border-cyan/40 hover:text-tech'
            }`}
          >
            {category.label}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryFilters
