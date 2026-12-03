import {
    getGenreName,
    formatRating,
    escapeHtml
} from '../utils/format.js';

export function renderCard(movie) {
    const posterClass = movie.genre_id === 1
        ? 'starwars'
        : movie.genre_id === 2
            ? 'hobbit'
            : 'rings';

    return `
        <article class="card">
            <div class="poster poster--${posterClass}">
                ${escapeHtml(movie.title)}
            </div>

            <h3 class="card__title">
                ${escapeHtml(movie.title)}
            </h3>

            <p class="card__text">
                ${getGenreName(movie.genre_id)} ·
                ${escapeHtml(movie.release_year ?? 'Невідомий рік')}
            </p>

            <p>⭐ ${formatRating(movie.rating)}</p>

            <div class="card__footer">
                <button class="button button--primary"
                        data-action="open"
                        data-id="${escapeHtml(movie.id)}">
                    Детальніше
                </button>
            </div>
        </article>
    `;
}