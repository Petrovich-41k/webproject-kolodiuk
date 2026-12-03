import { getCache, setCache } from './cache.js';
import { Movie } from '../models/Movie.js';

const BASE_URL = 'https://api.testingapis.com/api';

async function request(path, options = {}) {
    const response = await fetch(`${BASE_URL}${path}`, options);

    if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    throw error;
}

    return response.json();
}

export async function getRawMovies(query = '', options = {}) {
   return request(`/Movies?q=${encodeURIComponent(query)}`, options);
}

export function toMovie(raw) {
    const genres = raw.genres ?? [];

    const genreId = genres.includes('Sci-Fi')
        ? 1
        : genres.includes('Fantasy') ? 2 : 3;

    return Movie.fromObject({
        id: raw.id,
        title: raw.title ?? 'Без назви',
        description: `Режисер: ${raw.director ?? 'Невідомий'}`,
        release_year: raw.year ?? null,
        rating: raw.rating ?? null,
        poster_url: raw.poster ?? '',
        genre_id: genreId
    });
}

export async function getMovies(query = '', options = {}) {
    const { force = false, ...fetchOptions } = options;

    if (!force) {
        const cached = getCache(query);

        if (cached !== null) {
            console.log('Дані отримано з кешу');
            return cached.map(toMovie);
        }
    }

    const data = await getRawMovies(query, fetchOptions);

    setCache(query, data);

    console.log('Дані отримано з API');
    return data.map(toMovie);
}