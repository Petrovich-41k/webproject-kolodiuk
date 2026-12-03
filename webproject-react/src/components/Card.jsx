import { Button } from './Button.jsx';
import { getGenreName, formatRating } from '../utils/format.js';

export function Card({ movie, onOpen }) {
    const posterClass = movie.genre_id === 1
        ? 'starwars'
        : movie.title.startsWith('Хобіт')
            ? 'hobbit'
            : 'rings';

    return (
        <article className="card">
            <div className={`poster poster--${posterClass}`}>
                {movie.title}
            </div>

            <h3 className="card__title">
                {movie.title}
            </h3>

            <p className="card__text">
                {getGenreName(movie.genre_id)} · {movie.release_year}
            </p>

            <p>⭐ {formatRating(movie.rating)}</p>

            <div className="card__footer">
                <Button onClick={() => onOpen(movie)}>
                    Детальніше
                </Button>
            </div>
        </article>
    );
}