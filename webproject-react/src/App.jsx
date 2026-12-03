import { MaterialList } from './components/MaterialList.jsx';
import { Store } from './services/store.js';
import { movies } from './data/movies.js';

const store = new Store(movies);

export default function App() {
    const items = store.search('');

    function handleOpen(movie) {
        console.log('Обраний фільм:', movie);
    }

    return (
        <main className="container">
            <header>
                <h1>Кінокаталог</h1>
                <p>Автор: Колодюк Іван, група 5-ІПБ</p>
            </header>

            <section className="section">
                <h2>Каталог фільмів</h2>

                <MaterialList
                    items={items}
                    onOpen={handleOpen}
                />
            </section>

            <footer>
                <p>Кінокаталог © 2026</p>
            </footer>
        </main>
    );
}