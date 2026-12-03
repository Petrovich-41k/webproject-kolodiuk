import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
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
            <Header />

            <section className="section">
                <h2>Каталог фільмів</h2>

                <MaterialList
                    items={items}
                    onOpen={handleOpen}
                />
            </section>

            <Footer />
        </main>
    );
}