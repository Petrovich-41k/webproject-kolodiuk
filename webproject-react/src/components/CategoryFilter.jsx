import { Button } from './Button.jsx';

export function CategoryFilter({ categories, value, onChange }) {
    return (
        <div>
            <Button
                variant={value === null ? 'primary' : 'ghost'}
                onClick={() => onChange(null)}
            >
                Усі фільми
            </Button>

            {categories.map(category => (
                <Button
                    key={category.id}
                    variant={value === category.id ? 'primary' : 'ghost'}
                    onClick={() => onChange(category.id)}
                >
                    {category.name}
                </Button>
            ))}
        </div>
    );
}