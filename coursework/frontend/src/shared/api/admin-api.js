import { apiDelete, apiPostForm, apiPutForm } from './client'

const appendField = (form, key, value, transform, required = false) => {
  const isEmpty = value === undefined || value === null || value === ''
  if (isEmpty && !required) return
  if (value === undefined || value === null) return
  form.append(key, transform ? transform(value) : value)
}

const buildForm = (fields) => {
  const form = new FormData()
  for (const [key, value, transform, required] of fields) {
    appendField(form, key, value, transform, required)
  }
  return form
}

const asString = (value) => String(value)

export const createMovie = (data) =>
  apiPostForm('/api/movies/new', buildForm([
    ['title', data.title, null, true],
    ['poster', data.poster, null, true],
    ['description', data.description, null, true],
    ['video', data.video],
  ]))

export const uploadMovieVideo = (id, video) =>
  apiPutForm(`/api/movies/${id}/change`, buildForm([
    ['video', video, null, true],
  ]))

export const deleteMovie = (id) => apiDelete(`/api/movies/delete/${id}`)

export const createSerial = (data) =>
  apiPostForm('/api/serials/new', buildForm([
    ['title', data.title, null, true],
    ['poster', data.poster, null, true],
    ['description', data.description, null, true],
  ]))

export const updateSerial = (id, data) =>
  apiPutForm(`/api/serials/change/${id}`, buildForm([
    ['title', data.title],
    ['poster', data.poster],
    ['description', data.description],
  ]))

export const deleteSerial = (id) => apiDelete(`/api/serials/delete/${id}`)

export const createSeason = (data) =>
  apiPostForm('/api/season/new', buildForm([
    ['serialId', data.serialId, asString, true],
    ['seasonNumber', data.seasonNumber, asString, true],
    ['title', data.title],
    ['icon', data.icon],
    ['description', data.description],
  ]))

export const updateSeason = (id, data) =>
  apiPutForm(`/api/season/change/${id}`, buildForm([
    ['seasonNumber', data.seasonNumber, asString],
    ['title', data.title],
    ['poster', data.poster],
    ['description', data.description],
  ]))

export const deleteSeason = (id) => apiDelete(`/api/season/delete/${id}`)

export const createEpisode = (data) =>
  apiPostForm('/api/episode/new', buildForm([
    ['seasonId', data.seasonId, asString, true],
    ['episodeNumber', data.episodeNumber, asString, true],
    ['title', data.title, null, true],
    ['description', data.description],
    ['video', data.video],
  ]))

export const updateEpisode = (id, data) =>
  apiPutForm(`/api/episode/change/${id}`, buildForm([
    ['episodeNumber', data.episodeNumber, asString],
    ['title', data.title],
    ['description', data.description],
    ['video', data.video],
  ]))

export const deleteEpisode = (id) => apiDelete(`/api/episode/delete/${id}`)
