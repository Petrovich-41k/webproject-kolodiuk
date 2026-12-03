import { Card } from './Card.jsx';
import { Alert } from './Alert.jsx';

export function MaterialList({ items, onOpen }) {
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