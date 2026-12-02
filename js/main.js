import { movies } from './data/movies.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';

const store = new Store(movies);

const catalog = document.querySelector('#catalog');

catalog.innerHTML = renderList(store.sortedByTitle());

console.log('Кількість фільмів:', store.all().length);
console.log('Кількість за жанрами:', store.countByCategory());
console.log('Пошук Хобіт:', store.search('Хобіт'));