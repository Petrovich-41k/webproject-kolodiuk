export class Movie {
    #id;

    constructor({ id, title, description, release_year,
                  rating, poster_url, genre_id }) {
        this.#id = id;
        this.title = title;
        this.description = description;
        this.release_year = release_year;
        this.rating = rating;
        this.poster_url = poster_url;
        this.genre_id = genre_id;
    }

    get id() {
        return this.#id;
    }

    matches(query) {
        return this.title.toLowerCase()
            .includes(query.trim().toLowerCase());
    }

    isHighlyRated() {
        return this.rating >= 8;
    }

    getInfo() {
        return `${this.title} (${this.release_year})`;
    }

    static fromObject(obj) {
        return new Movie(obj);
    }
}

export class FeaturedMovie extends Movie {
    constructor(obj) {
        super(obj);
    }

    getInfo() {
        return `${super.getInfo()} — Рекомендовано`;
    }
}