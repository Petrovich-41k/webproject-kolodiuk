export function Field({
    label,
    name,
    value = '',
    error = '',
    onChange
}) {
    return (
        <div className={`field ${error ? 'field--invalid' : ''}`}>
            <label htmlFor={name}>{label}</label>

            <input
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                aria-invalid={Boolean(error)}
            />

            <span className="field__error">
                {error}
            </span>
        </div>
    );
}