import React from 'react';
import { Link } from 'react-router-dom';
import { useLibrary } from '../LibraryContext';

export default function Home() {
    const { user } = useLibrary();
    return <div className="home-page">
        <section className="hero-panel">
            <div className="hero-copy">
                <p className="eyebrow">YOUR READING SPACE</p>
                <h1>Find your next favorite book.</h1>
                <p className="hero-description">Explore the library, save the books you love, and keep your thoughts together in one personal collection.</p>
                <Link className="btn btn-primary action-btn" to="/search">Search the library <span aria-hidden="true">→</span></Link>
            </div>
            <div className="book-art" aria-hidden="true"><div className="art-book book-one"></div><div className="art-book book-two"></div><div className="art-book book-three"></div></div>
        </section>
        <section className="home-bottom">
            <div><p className="eyebrow">YOUR COLLECTION</p><h2>Keep a shelf of favorites</h2>
                <p>Save discoveries and add a note whenever inspiration strikes.</p></div>
            <Link className="btn btn-outline-primary action-btn" to={user ? '/favorites' : '/signup'}>{user ? 'My favorites' : 'Create an account'}</Link>
        </section>
    </div>;
}
