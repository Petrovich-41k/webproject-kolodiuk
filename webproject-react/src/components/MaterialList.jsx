import { Card } from './Card.jsx';
import { Alert } from './Alert.jsx';

export function MaterialList({ items, onOpen, status = 'success' }) {
    if (status === 'loading') {
        return (
            <div className="ui-kit__grid" aria-busy="true">
                {[1, 2, 3].map(id => (
                    <article className="card" key={id}>
                        <div className="poster">
                            Завантаження...
                        </div>
                    </article>
                ))}
            </div>
        );
    }

    if (status === 'error') {
        return (
            <Alert variant="error">
                Не вдалося завантажити фільми
            </Alert>
        );
    }

    if (items.length === 0) {
        return (
            <Alert variant="warning">
                Нічого не знайдено
            </Alert>
        );
    }

    return (
        <div className="ui-kit__grid">
            {items.map(movie => (
                <Card
                    key={movie.id}
                    movie={movie}
                    onOpen={onOpen}
                />
            ))}
        </div>
    );
}