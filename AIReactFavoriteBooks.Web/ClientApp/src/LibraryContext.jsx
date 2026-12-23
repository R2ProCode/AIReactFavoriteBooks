import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';

const LibraryContext = createContext(null);
export const useLibrary = () => useContext(LibraryContext);

export function LibraryProvider({ children }) {
    const [user, setUser] = useState(null);
    const [ready, setReady] = useState(false);
    const [favorites, setFavorites] = useState([]);
    const [favoriteError, setFavoriteError] = useState('');
    const [busy, setBusy] = useState(false);

    async function loadFavorites() {
        try {
            const list = await api('/favorites');
            setFavorites(list);
            setFavoriteError('');
        } catch (error) {
            setFavoriteError(error.message);
        }
    }

    useEffect(() => {
        let active = true;
        api('/account/me').then(async account => {
            if (!active) return;
            setUser(account);
            await loadFavorites();
        }).catch(() => {}).finally(() => { if (active) setReady(true); });
        return () => { active = false; };
    }, []);

    async function signIn(mode, credentials) {
        const account = await api('/account/' + mode, { method: 'POST', body: JSON.stringify(credentials) });
        setUser(account);
        setFavorites([]);
        await loadFavorites();
    }

    async function signOut() {
        await api('/account/logout', { method: 'POST' });
        setUser(null);
        setFavorites([]);
        setFavoriteError('');
    }

    async function changeFavorite(book) {
        if (busy) return;
        setBusy(true);
        try {
            const existing = favorites.find(item => item.openLibraryId === book.openLibraryId);
            if (existing) {
                await api('/favorites/' + existing.id, { method: 'DELETE' });
                setFavorites(list => list.filter(item => item.id !== existing.id));
            } else {
                const { openLibraryId, title, author, pageCount, coverUrl } = book;
                const added = await api('/favorites', { method: 'POST', body: JSON.stringify({
                    openLibraryId, title, author, pageCount, coverUrl: coverUrl || null
                }) });
                setFavorites(list => [added, ...list]);
            }
        } finally { setBusy(false); }
    }

    async function saveNote(id, note) {
        const updated = await api('/favorites/' + id + '/note', { method: 'PUT', body: JSON.stringify({ note }) });
        setFavorites(list => list.map(item => item.id === id ? updated : item));
    }

    return <LibraryContext.Provider value={{ user, ready, favorites, favoriteError, loadFavorites, busy,
        signIn, signOut, changeFavorite, saveNote }}>{children}</LibraryContext.Provider>;
}
