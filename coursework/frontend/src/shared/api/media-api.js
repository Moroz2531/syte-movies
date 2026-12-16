import { apiGet, apiGetText, fileUrl } from './client'

const mapMovie = (item) => {
  return {
    id: item.id,
    title: item.title,
    type: 'movie',
    poster: fileUrl(item.poster),
  }
}

const mapSerial = (item) => {
  return {
    id: item.id,
    title: item.title,
    type: 'series',
    poster: fileUrl(item.poster),
  }
}

export const getMovies = async () => {
  const data = await apiGet('/api/movies')
  return (data || []).map(mapMovie)
}

export const getSeries = async () => {
  const data = await apiGet('/api/serials')
  return (data || []).map(mapSerial)
}

const getDescription = async (item) => {
  try {
    return item.description ? await apiGetText(`/api/movies/download/${encodeURIComponent(item.description)}`) : ''
  } catch {
    return ''
  }
}

export const getMovieById = async (id) => {
  const item = await apiGet(`/api/movies/${id}`)
  
  return {
    id: item.id,
    title: item.title,
    type: 'movie',
    poster: fileUrl(item.poster),
    description: await getDescription(item),
    video: fileUrl(item.video),
  }
}

export const getSerialById = async (id) => {
  const item = await apiGet(`/api/serials/${id}/seasons`)

  return {
    id: item.id,
    title: item.title,
    type: 'series',
    poster: fileUrl(item.poster),
    description: await getDescription(item),
    seasons: item.seasons || [],
  }
}

export const getSeasonById = async (id) => {
  const item = await apiGet(`/api/season/${id}/episodes`)

  return {
    id: item.id,
    title: item.title,
    poster: fileUrl(item.poster),
    description: await getDescription(item),
    episodes: item.episodes || [],
  }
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
