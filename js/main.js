import { movies } from './data/movies.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';

const store = new Store(movies);
const catalog = document.querySelector('#catalog');
const search = document.querySelector('#search');
const genreButtons = document.querySelectorAll('[data-genre]');

let state = {
    query: '',
    category: null
};

function update() {
    const list = store.search(state.query)
        .filter(movie =>
            !state.category || movie.genre_id === state.category
        )
        .sort((a, b) => a.title.localeCompare(b.title, 'uk'));

    catalog.innerHTML = renderList(list);
}

search.addEventListener('input', () => {
    state = { ...state, query: search.value };
    update();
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
