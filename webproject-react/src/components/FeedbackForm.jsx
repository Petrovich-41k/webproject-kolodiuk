import { useState } from 'react';
import { Field } from './Field.jsx';
import { Alert } from './Alert.jsx';
import { validate } from '../utils/validate.js';

const initialForm = {
    name: '',
    email: '',
    movie: '',
    year: ''
};

export function FeedbackForm() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    function handleChange(field, value) {
        setForm(prev => ({ ...prev, [field]: value }));
        setErrors(prev => ({ ...prev, [field]: '' }));
        setSuccess(false);
    }

    function handleSubmit(event) {
        event.preventDefault();

        const result = validate(form);
        setErrors(result);

        if (Object.keys(result).length > 0) {
            setSuccess(false);
            return;
        }

        setSuccess(true);
        setForm(initialForm);
    }

    return (
        <section className="section">
            <h2>Запропонувати фільм</h2>

            <form onSubmit={handleSubmit} noValidate>
                {[
                    ['name', "Ваше ім'я"],
                    ['email', 'Електронна пошта'],
                    ['movie', 'Назва фільму'],
                    ['year', 'Рік випуску']
                ].map(([name, label]) => (
                    <Field
                        key={name}
                        name={name}
                        label={label}
                        value={form[name]}
                        error={errors[name]}
                        onChange={e => handleChange(name, e.target.value)}
                    />
                ))}

                <button type="submit" className="button button--primary">
                    Надіслати пропозицію
                </button>

                {success && (
                    <Alert variant="success">
                        Пропозицію успішно прийнято!
                    </Alert>
                )}
            </form>
        </section>
    );
}