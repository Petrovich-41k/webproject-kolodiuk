import { useState } from 'react';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { MaterialList } from './components/MaterialList.jsx';
import { SearchField } from './components/SearchField.jsx';
import { CategoryFilter } from './components/CategoryFilter.jsx';
import { Store } from './services/store.js';
import { movies, genres } from './data/movies.js';
import { Modal } from './components/Modal.jsx';
import { FeedbackForm } from './components/FeedbackForm.jsx';

const store = new Store(movies);

export default function App() {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState(null);
    const [sort, setSort] = useState('title');
    const [status, setStatus] = useState('success');
    const [selectedMovie, setSelectedMovie] = useState(null);

    const items = store.search(query)
        .filter(movie => !category || movie.genre_id === category)
        .sort((a, b) => {
            if (sort === 'rating') return b.rating - a.rating;
            if (sort === 'year') return b.release_year - a.release_year;
            return a.title.localeCompare(b.title, 'uk');
        });

    function handleOpen(movie) {
    setSelectedMovie(movie);
}
    return (
        <main className="container">
            <Header />

            <section className="section">
                <h2>Пошук фільмів</h2>

                <SearchField value={query} onChange={setQuery} />

                <CategoryFilter
                    categories={genres}
                    value={category}
                    onChange={setCategory}
                />

                <label htmlFor="sort">Сортування</label>

                <select
                    id="sort"
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                >
                    <option value="title">За назвою</option>
                    <option value="rating">За рейтингом</option>
                    <option value="year">За роком</option>
                </select>
            </section>

            <section className="section">
                <h2>Каталог фільмів</h2>

                <MaterialList
    items={items}
    onOpen={handleOpen}
    status={status}
/>
            </section>
{selectedMovie && (
    <Modal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
    />
)}
<FeedbackForm />
            <Footer />
        </main>
    );
}