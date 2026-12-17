export function formatRating(value) {
  if (value == null) return ''
  return Number(value).toFixed(1)
}

export function formatYear(year) {
  if (!year) return ''
  return String(year)
}

export function formatGenres(genres) {
  if (!Array.isArray(genres)) return ''
  return genres.join(', ')
}

export default formatRating
