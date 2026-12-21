export function normalizeSearchText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function getCategoryLabel(categories, categoryId) {
  return categories.find((category) => category.id === categoryId)?.label ?? ''
}

export function filterServices(items, query, categoryId, categories) {
  const tokens = normalizeSearchText(query).split(/\s+/).filter(Boolean)
  const matchesCategory = (service) => categoryId === 'all' || service.category === categoryId

  if (tokens.length === 0) {
    return items.filter(matchesCategory)
  }

  return items.filter((service) => {
    if (!matchesCategory(service)) return false

    const searchableText = normalizeSearchText(
      [
        service.name,
        service.shortDescription,
        service.fullDescription,
        getCategoryLabel(categories, service.category),
        ...(service.keywords ?? []),
        ...(service.features ?? []),
      ].join(' '),
    )

    return tokens.every((token) => searchableText.includes(token))
  })
}

export function paginate(items, page, pageSize) {
  const safePageSize = Math.max(1, pageSize)
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / safePageSize))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const start = (safePage - 1) * safePageSize

  return {
    items: items.slice(start, start + safePageSize),
    page: safePage,
    totalPages,
    total,
  }
}
