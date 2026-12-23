import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useLibrary } from '../LibraryContext';

export default function Layout({ children }) {
    const { user, signOut } = useLibrary();
    const [open, setOpen] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const nav = (path, label) => <NavLink to={path} end onClick={() => setOpen(false)} className="site-nav-link">{label}</NavLink>;
    async function logout() {
        try {
            await signOut();
            setOpen(false);
            setError('');
            navigate('/');
        } catch (e) { setError(e.message); }
    }
    return <div className="site-shell">
        <header className="site-header"><div className="container nav-inner">
            <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">B</span> BookShelf</Link>
            <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>Menu</button>
            <nav id="main-nav" className={'site-nav' + (open ? ' is-open' : '')} aria-label="Main navigation">
                {nav('/', 'Home')}{nav('/search', 'Search')}
                {user ? <>{nav('/favorites', 'My favorites')}<button className="site-nav-link" onClick={logout}>Logout</button></>
                    : <>{nav('/signup', 'Sign up')}{nav('/login', 'Login')}</>}
            </nav>
        </div></header>
        <main className="container main-content">
            {error && <div className="alert alert-danger" role="alert">{error}</div>}
            {children}
        </main>
        <footer className="site-footer"><div className="container">BookShelf · Your personal reading collection</div></footer>
    </div>;
}
