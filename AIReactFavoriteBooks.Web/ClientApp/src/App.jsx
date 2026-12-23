import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { LibraryProvider } from './LibraryContext';
import Home from './Pages/Home';
import Search from './Pages/Search';
import Account from './Pages/Account';
import Favorites from './Pages/Favorites';
import './Styles/site.css';

export default function App() {
    return <LibraryProvider><Layout><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/signup" element={<Account key="signup" mode="signup" />} />
        <Route path="/login" element={<Account key="login" mode="login" />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="*" element={<p className="py-5">Page not found.</p>} />
    </Routes></Layout></LibraryProvider>;
}
