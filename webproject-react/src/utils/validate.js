export function validate({ name, email, movie, year }) {
    const errors = {};

    if (!name?.trim()) {
        errors.name = "Вкажіть ім'я";
    } else if (name.trim().length < 2) {
        errors.name = "Мінімум 2 символи";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email ?? '')) {
        errors.email = "Некоректна електронна пошта";
    }

    if (!movie?.trim()) {
        errors.movie = "Вкажіть назву фільму";
    } else if (movie.trim().length < 3) {
        errors.movie = "Мінімум 3 символи";
    }

    const maxYear = new Date().getFullYear();

    if (!year || !Number.isInteger(Number(year)) ||
        Number(year) < 1895 || Number(year) > maxYear) {
        errors.year = `Вкажіть рік від 1895 до ${maxYear}`;
    }

    return errors;
}