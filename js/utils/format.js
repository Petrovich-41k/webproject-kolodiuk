import { genres } from '../data/movies.js';

export function getGenreName(id) {
    return genres.find(genre => genre.id === id)?.name
        ?? 'Невідомий жанр';
}

export function formatRating(rating) {
    return rating.toFixed(1);
}