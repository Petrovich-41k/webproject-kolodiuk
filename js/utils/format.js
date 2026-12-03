export function getGenreName(id) {
    const genres = {
        1: 'Фантастика',
        2: 'Фентезі',
        3: 'Інші жанри'
    };

    return genres[id] ?? 'Невідомий жанр';
}

export function formatRating(rating) {
    return rating == null ? 'Немає оцінки' : rating.toFixed(1);
}

export function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}