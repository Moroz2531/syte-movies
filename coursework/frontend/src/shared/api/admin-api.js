import { apiDelete, apiPostForm, apiPutForm } from './client'

export const createMovie = async (data) => {
  const form = new FormData()
  form.append('title', data.title)
  form.append('poster', data.poster)
  form.append('description', data.description)
  if (data.video) {
    form.append('video', data.video)
  }
  return apiPostForm('/api/movies/new', form)
}

export const uploadMovieVideo = async (id, video) => {
  const form = new FormData()
  form.append('video', video)
  return apiPutForm(`/api/movies/${id}/change`, form)
}

export const deleteMovie = async (id) => {
  return apiDelete(`/api/movies/delete/${id}`)
}

export const createSerial = async (data) => {
  const form = new FormData()
  form.append('title', data.title)
  form.append('poster', data.poster)
  form.append('description', data.description)
  return apiPostForm('/api/serials/new', form)
}

export const updateSerial = async (id, data) => {
  const form = new FormData()
  if (data.title) form.append('title', data.title)
  if (data.poster) form.append('poster', data.poster)
  if (data.description) form.append('description', data.description)
  return apiPutForm(`/api/serials/change/${id}`, form)
}

export const deleteSerial = async (id) => {
  return apiDelete(`/api/serials/delete/${id}`)
}

export const createSeason = async (data) => {
  const form = new FormData()
  form.append('serialId', String(data.serialId))
  form.append('seasonNumber', String(data.seasonNumber))
  if (data.title) form.append('title', data.title)
  if (data.icon) form.append('icon', data.icon)
  if (data.description) form.append('description', data.description)
  return apiPostForm('/api/season/new', form)
}

export const updateSeason = async (id, data) => {
  const form = new FormData()
  if (data.seasonNumber) form.append('seasonNumber', String(data.seasonNumber))
  if (data.title) form.append('title', data.title)
  if (data.poster) form.append('poster', data.poster)
  if (data.description) form.append('description', data.description)
  return apiPutForm(`/api/season/change/${id}`, form)
}

export const deleteSeason = async (id) => {
  return apiDelete(`/api/season/delete/${id}`)
}

export const createEpisode = async (data) => {
  const form = new FormData()
  form.append('seasonId', String(data.seasonId))
  form.append('episodeNumber', String(data.episodeNumber))
  form.append('title', data.title)
  if (data.description) form.append('description', data.description)
  if (data.video) form.append('video', data.video)
  return apiPostForm('/api/episode/new', form)
}

export const updateEpisode = async (id, data) => {
  const form = new FormData()
  if (data.episodeNumber) form.append('episodeNumber', String(data.episodeNumber))
  if (data.title) form.append('title', data.title)
  if (data.description) form.append('description', data.description)
  if (data.video) form.append('video', data.video)
  return apiPutForm(`/api/episode/change/${id}`, form)
}

export const deleteEpisode = async (id) => {
  return apiDelete(`/api/episode/delete/${id}`)
}
