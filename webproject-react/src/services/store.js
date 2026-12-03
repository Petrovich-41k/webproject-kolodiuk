import { Movie } from '../models/Movie.js';

export class Store {
    #items = [];

    constructor(items) {
        this.#items = items.map(Movie.fromObject);
    }

    all() {
        return [...this.#items];
    }

    search(query) {
        return this.#items.filter(movie => movie.matches(query));
    }

    byCategory(genreId) {
        return this.#items.filter(movie => movie.genre_id === genreId);
    }

    byId(id) {
        return this.#items.find(movie => movie.id === id);
    }

    sortedByTitle() {
        return [...this.#items].sort((a, b) =>
            a.title.localeCompare(b.title, 'uk')
        );
    }

    countByCategory() {
        return this.#items.reduce((result, movie) => {
            const key = movie.genre_id;
            result[key] = (result[key] || 0) + 1;
            return result;
        }, {});
    }

    sortedByRating() {
        return [...this.#items].sort((a, b) =>
            b.rating - a.rating
        );
    }
}