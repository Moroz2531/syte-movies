import { apiGet, apiGetText, fileUrl } from './client'

const mapListItem = (type) => (item) => ({
  id: item.id,
  title: item.title,
  type,
  poster: fileUrl(item.poster),
})

const getDescription = async (item) => {
  if (!item.description) return ''
  try {
    return await apiGetText(`/api/movies/download/${encodeURIComponent(item.description)}`)
  } catch {
    return ''
  }
}

const mapDetails = async (item, extra = {}) => ({
  id: item.id,
  title: item.title,
  poster: fileUrl(item.poster),
  description: await getDescription(item),
  ...extra,
})

export const getMovies = async () => {
  const data = await apiGet('/api/movies')
  return (data || []).map(mapListItem('movie'))
}

export const getSeries = async () => {
  const data = await apiGet('/api/serials')
  return (data || []).map(mapListItem('series'))
}

export const getMovieById = async (id) => {
  const item = await apiGet(`/api/movies/${id}`)
  return mapDetails(item, { type: 'movie', video: fileUrl(item.video) })
}

export const getSerialById = async (id) => {
  const item = await apiGet(`/api/serials/${id}/seasons`)
  return mapDetails(item, { type: 'series', seasons: item.seasons || [] })
}

export const getSeasonById = async (id) => {
  const item = await apiGet(`/api/season/${id}/episodes`)
  return mapDetails(item, { episodes: item.episodes || [] })
}

export const getEpisodeById = async (id) => {
  const item = await apiGet(`/api/episode/${id}`)
  return {
    id: item.id,
    title: item.title,
    description: await getDescription(item),
    video: fileUrl(item.video),
  }
}
