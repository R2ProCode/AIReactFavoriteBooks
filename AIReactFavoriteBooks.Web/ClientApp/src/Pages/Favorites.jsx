import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLibrary } from '../LibraryContext';
import BookCard from '../components/BookCard';

function FavoriteCard({ book }) {
    const { changeFavorite, saveNote, busy } = useLibrary();
    const [mode, setMode] = useState('');
    const [note, setNote] = useState(book.note || '');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    async function save(e) {
        e.preventDefault();
        setSaving(true);
        try { await saveNote(book.id, note); setMode(''); setError(''); }
        catch (e) { setError(e.message); }
        finally { setSaving(false); }
    }
    async function remove() {
        try { await changeFavorite(book); } catch (e) { setError(e.message); }
    }
    return <div>
        <BookCard book={book}>
            <button className="btn btn-outline-primary" onClick={() => { setNote(book.note || ''); setMode('edit'); }}>{book.note ? 'Edit note' : 'Add note'}</button>
            <button className="btn btn-outline-secondary" disabled={!book.note} onClick={() => setMode(mode === 'show' ? '' : 'show')}>Show note</button>
            <button className="btn btn-outline-danger delete-btn" disabled={busy} onClick={remove} aria-label={'Delete ' + book.title} title="Remove favorite">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" /></svg>
            </button>
        </BookCard>
        {mode === 'show' && <div className="note-panel"><p>{book.note}</p><button className="btn btn-sm btn-outline-secondary" onClick={() => setMode('')}>Close</button></div>}
        {mode === 'edit' && <form className="note-panel" onSubmit={save}>
            <label className="form-label" htmlFor={'note-' + book.id}>Personal note</label>
            <textarea id={'note-' + book.id} className="form-control mb-2" value={note} maxLength={4000} onChange={e => setNote(e.target.value)} rows={3} />
            <button className="btn btn-primary me-2" disabled={saving}>Save note</button>
            <button className="btn btn-outline-secondary" type="button" onClick={() => setMode('')}>Cancel</button>
        </form>}
        {error && <p className="text-danger" role="alert">{error}</p>}
    </div>;
}

export default function Favorites() {
    const { user, ready, favorites, favoriteError, loadFavorites } = useLibrary();
    if (!ready) return <p role="status">Loading your collection…</p>;
    if (!user) return <section className="page-section"><h1>My favorites</h1><p>Please sign in to view your collection.</p><Link className="btn btn-primary" to="/login">Login</Link></section>;
    return <section className="page-section">
        <p className="eyebrow">YOUR COLLECTION</p><h1>My favorites</h1>
        <p className="page-intro">Your saved books and personal notes.</p>
        {favoriteError && <div className="alert alert-warning" role="alert">{favoriteError} <button className="btn btn-sm btn-outline-secondary" onClick={loadFavorites}>Retry</button></div>}
        {!favoriteError && favorites.length === 0 && <div className="empty-panel"><h2>Your shelf is empty</h2><p>Find a book in the library to get started.</p><Link className="btn btn-primary" to="/search">Search books</Link></div>}
        <div className="book-grid">{favorites.map(book => <FavoriteCard key={book.id} book={book} />)}</div>
    </section>;
}
