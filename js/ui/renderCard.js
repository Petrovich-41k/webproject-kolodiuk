import { getGenreName, formatRating } from '../utils/format.js';

export function renderCard(movie) {
    const posterClass = movie.genre_id === 1
        ? 'starwars'
        : movie.title.startsWith('Хобіт')
            ? 'hobbit'
            : 'rings';

    return `
        <article class="card">
            <div class="poster poster--${posterClass}">
                ${movie.title}
            </div>

            <h3 class="card__title">${movie.title}</h3>

            <p class="card__text">
                ${getGenreName(movie.genre_id)} · ${movie.release_year}
            </p>

            <p>⭐ ${formatRating(movie.rating)} / 10</p>

            <div class="card__footer">
                <button class="button button--primary"
                        data-action="open" data-id="${movie.id}">
                    Детальніше
                </button>
            </div>
        </article>
    `;
}