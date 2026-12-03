import { Field } from './Field.jsx';

export function SearchField({ value, onChange }) {
    return (
        <Field
            label="Назва фільму"
            name="search"
            value={value}
            onChange={event => onChange(event.target.value)}
        />
    );
}