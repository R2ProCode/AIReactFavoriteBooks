import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLibrary } from '../LibraryContext';

export default function Account({ mode }) {
    const signup = mode === 'signup';
    const { signIn, user } = useLibrary();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    async function submit(e) {
        e.preventDefault();
        setLoading(true);
        setError('');
        try { await signIn(mode, { email, password }); navigate('/favorites'); }
        catch (e) { setError(e.message); }
        finally { setLoading(false); }
    }
    if (user) return <section className="page-section"><p>You are already signed in.</p><Link to="/favorites">My favorites</Link></section>;
    return <section className="page-section"><div className="account-panel">
        <p className="eyebrow">YOUR ACCOUNT</p><h1>{signup ? 'Create an account' : 'Welcome back'}</h1>
        <p className="page-intro">{signup ? 'Save books and keep personal notes.' : 'Sign in to access your favorite books.'}</p>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <form onSubmit={submit}>
            <div className="mb-3"><label className="form-label" htmlFor="email">Email</label>
                <input className="form-control" id="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} /></div>
            <div className="mb-4"><label className="form-label" htmlFor="password">Password</label>
                <input className="form-control" id="password" type="password" autoComplete={signup ? 'new-password' : 'current-password'}
                    minLength={8} maxLength={128} required value={password} onChange={e => setPassword(e.target.value)} /></div>
            <button className="btn btn-primary w-100" disabled={loading}>{loading ? 'Please wait…' : signup ? 'Sign up' : 'Login'}</button>
        </form>
        <p className="account-switch">{signup ? 'Already have an account? ' : 'New to BookShelf? '}
            <Link to={signup ? '/login' : '/signup'}>{signup ? 'Login' : 'Sign up'}</Link></p>
    </div></section>;
}
