import { renderCard } from './renderCard.js';

export function renderList(movies) {
    if (movies.length === 0) {
        return `
            <div class="alert alert--warning">
                Нічого не знайдено
            </div>
        `;
    }

    return movies.map(renderCard).join('');
}