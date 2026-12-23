import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { useLibrary } from '../LibraryContext';
import BookCard from '../components/BookCard';

export default function Search() {
    const [params, setParams] = useSearchParams();
    const query = params.get('query') || '';
    const [input, setInput] = useState(query);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { user, ready, favorites, favoriteError, busy, changeFavorite } = useLibrary();
    useEffect(() => {
        setInput(query);
        setBooks([]);
        setError('');
        if (!query) { setLoading(false); return; }
        const controller = new AbortController();
        setLoading(true);
        api('/books/search?query=' + encodeURIComponent(query), { signal: controller.signal })
            .then(data => setBooks(data))
            .catch(e => { if (e.name !== 'AbortError') setError(e.message); })
            .finally(() => { if (!controller.signal.aborted) setLoading(false); });
        return () => controller.abort();
    }, [query]);
    function submit(e) {
        e.preventDefault();
        if (input.trim()) setParams({ query: input.trim() });
    }
    async function toggle(book) {
        setError('');
        try { await changeFavorite(book); } catch (e) { setError(e.message); }
    }
    return <section className="page-section">
        <p className="eyebrow">LIBRARY CATALOG</p><h1>Search books</h1>
        <p className="page-intro">Search by title, author, or another book keyword.</p>
        <form className="search-form" onSubmit={submit}>
            <label className="visually-hidden" htmlFor="book-query">Search books</label>
            <input id="book-query" className="form-control" placeholder="Try a title or author" value={input}
                maxLength={300} required onChange={e => setInput(e.target.value)} />
            <button className="btn btn-primary" type="submit">Search</button>
        </form>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {favoriteError && <div className="alert alert-warning" role="alert">Could not load favorites. Refresh your favorites before saving.</div>}
        {loading ? <div className="loading" role="status"><span className="spinner-border spinner-border-sm" /> Searching the library…</div>
            : query && !error && <><h2 className="results-heading">Results for “{query}” <span>{books.length}</span></h2>
                {books.length === 0 && <p>No books found. Try another search.</p>}
                <div className="book-grid">{books.map((book, index) => {
                    const saved = favorites.some(f => f.openLibraryId === book.openLibraryId);
                    return <BookCard key={book.openLibraryId || index} book={book}>
                        <button className={'btn ' + (saved ? 'btn-outline-danger' : 'btn-primary')}
                            disabled={!ready || !user || busy || !!favoriteError || !book.openLibraryId}
                            onClick={() => toggle(book)}>
                            {!ready ? 'Loading…' : !user ? 'Sign in to add to favorites' : saved ? 'Remove from favorites' : 'Add to favorites'}
                        </button>
                    </BookCard>;
                })}</div></>}
    </section>;
}
