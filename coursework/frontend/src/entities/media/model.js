/**
 * Модель сущности «Медиа» (фильм или сериал).
 *
 * Что нужно реализовать:
 * 1. JSDoc-тип Media со полями:
 *    id, title, type ('movie' | 'series'), poster, year, rating,
 *    genres: string[], description.
 * 2. Моковые наборы данных для двух секций главной страницы
 *    (массивы фильмов и сериалов) — пока бэкенд не готов.
 * 3. Либо подключить реальную загрузку через shared/api/media-api.
 *
 * @typedef {Object} Media
 * @property {number|string} id
 * @property {string} title
 * @property {'movie'|'series'} type
 * @property {string} [poster]
 * @property {number} [year]
 * @property {number} [rating]
 * @property {string[]} [genres]
 * @property {string} [description]
 */
export {}
