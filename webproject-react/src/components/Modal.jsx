import { useEffect } from 'react';
import { Button } from './Button.jsx';

export function Modal({ movie, onClose }) {
    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                onClose();
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return (
        <div className="modal modal--open">
            <div
                className="modal__overlay"
                onClick={onClose}
            />

            <div className="modal__window" role="dialog" aria-modal="true">
                <h2>{movie.title}</h2>

                <p>{movie.description}</p>
                <p>Рік випуску: {movie.release_year}</p>
                <p>Рейтинг: {movie.rating} / 10</p>

                <Button onClick={onClose}>
                    Закрити
                </Button>
            </div>
        </div>
    );
}