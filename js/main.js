
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';
import { validate } from './utils/validate.js';
import { getMovies } from './services/api.js';
import { debounce } from './utils/debounce.js'; 

let store = new Store([]);
const catalog = document.querySelector('#catalog');
const search = document.querySelector('#search');
const genreButtons = document.querySelectorAll('[data-genre]');

let state = {
    query: '',
    category: null,
    status: 'idle',
    error: null
};

function update() {
    if (state.status === 'loading') {
        catalog.innerHTML = `
            <div class="alert alert--warning">
                Завантаження фільмів...
            </div>
        `;
        return;
    }

    if (state.status === 'error') {
        catalog.innerHTML = `
            <div class="alert alert--error">
                ${state.error}
                <button class="button button--primary" id="retry">
                    Повторити
                </button>
            </div>
        `;

        document.querySelector('#retry')
            .addEventListener('click', load);

        return;
    }

    const list = store.search(state.query)
        .filter(movie =>
            !state.category || movie.genre_id === state.category
        )
        .sort((a, b) => a.title.localeCompare(b.title, 'uk'));

    catalog.innerHTML = renderList(list);
}

let controller;

const delayedLoad = debounce(load, 300);

search.addEventListener('input', () => {
    controller?.abort();
    state = { ...state, query: search.value };
    delayedLoad();
});

genreButtons.forEach(button => {
    button.addEventListener('click', () => {
        state = {
            ...state,
            category: Number(button.dataset.genre) || null
        };

        genreButtons.forEach(btn => {
            btn.classList.remove('button--primary');
            btn.classList.add('button--ghost');
        });

        button.classList.remove('button--ghost');
        button.classList.add('button--primary');

        update();
    });
});

update();
const modal = document.querySelector('#movie-modal');
const closeModalButton = document.querySelector('#close-modal');

let lastFocusedButton = null;

function openDetails(id, button) {
    const movie = store.byId(id);
    if (!movie) return;

    lastFocusedButton = button;

    document.querySelector('#modal-title').textContent = movie.title;
    document.querySelector('#modal-description').textContent = movie.description;
    document.querySelector('#modal-year').textContent =
        `Рік випуску: ${movie.release_year}`;
    document.querySelector('#modal-rating').textContent =
        `Рейтинг: ${movie.rating} / 10`;

    modal.classList.add('modal--open');
    closeModalButton.focus();
}

function closeModal() {
    modal.classList.remove('modal--open');
    lastFocusedButton?.focus();
}

catalog.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');

    if (!button) return;

    const { action, id } = button.dataset;

    if (action === 'open') {
        openDetails(Number(id), button);
    }
});

closeModalButton.addEventListener('click', closeModal);

modal.querySelector('.modal__overlay')
    .addEventListener('click', closeModal);

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' &&
        modal.classList.contains('modal--open')) {
        closeModal();
    }
});
const form = document.querySelector('#feedback-form');
const formResult = document.querySelector('#form-result');

function clearError(input) {
    const field = input.closest('.field');
    field.classList.remove('field--invalid');
    field.querySelector('.field__error').textContent = '';
    input.removeAttribute('aria-invalid');
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(form));
    const errors = validate(data);

    formResult.textContent = '';

    form.querySelectorAll('input').forEach(clearError);

    if (Object.keys(errors).length > 0) {
        Object.entries(errors).forEach(([name, message]) => {
            const input = form.elements[name];
            const field = input.closest('.field');

            field.classList.add('field--invalid');
            field.querySelector('.field__error').textContent = message;
            input.setAttribute('aria-invalid', 'true');
        });

        form.elements[Object.keys(errors)[0]].focus();
        return;
    }

    console.log('Пропозиція фільму:', data);

    formResult.innerHTML = `
        <div class="alert alert--success">
            Пропозицію успішно прийнято!
        </div>
    `;

    form.reset();
});

form.addEventListener('input', (event) => {
    if (event.target.matches('input')) {
        clearError(event.target);
    }
});
function getErrorMessage(error) {
    if (!navigator.onLine || error instanceof TypeError) {
        return "Немає з'єднання з мережею";
    }

    if (error.status === 404) {
        return 'Дані не знайдено (404)';
    }

    if (error.status === 401 || error.status === 403) {
        return 'Немає доступу до ресурсу';
    }

    if (error.status >= 500) {
        return 'Сервер тимчасово недоступний';
    }

    return 'Не вдалося завантажити фільми';
}
async function load(force = false) {
    controller?.abort();
    controller = new AbortController();

    const current = controller;

    state = { ...state, status: 'loading', error: null };
    update();

    try {
       const items = await getMovies(state.query, {
    signal: current.signal,
    force
});

        if (current.signal.aborted) return;

        store = new Store(items);
        state = { ...state, status: 'success' };

    } catch (error) {
        if (error.name === 'AbortError' || current.signal.aborted) return;

        state = {
            ...state,
            status: 'error',
            error: getErrorMessage(error)
        };
    }

    update();
}
document.querySelector('#refresh')
    .addEventListener('click', () => load(true));
load();