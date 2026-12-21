import Icon from './Icon'

function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <Icon
        name="search"
        className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar por nombre, categoría o palabra clave…"
        aria-label="Buscar servicios"
        className="w-full rounded-xl border border-slate-200 bg-light/60 py-3 pr-11 pl-11 text-sm text-navy outline-none transition placeholder:text-slate-400 focus:border-cyan focus:bg-white focus:ring-4 focus:ring-cyan/10 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Limpiar búsqueda"
          className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-tech"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export default SearchBar
