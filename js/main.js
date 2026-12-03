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
catalog.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');

    if (!button) return;

    const { action, id } = button.dataset;

    if (action === 'open') {
        const movie = store.byId(Number(id));
        alert(movie.getInfo());
    }
});
catalog.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => {
        console.log('Прямий обробник працює');
    });
});