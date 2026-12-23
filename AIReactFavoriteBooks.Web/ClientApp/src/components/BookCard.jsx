import React from 'react';

export default function BookCard({ book, children }) {
    const coverUrl = /^https?:\/\//i.test(book.coverUrl || '') ? book.coverUrl : null;
    const [failedUrl, setFailedUrl] = React.useState(null);
    const cover = coverUrl && failedUrl !== coverUrl
        ? <img src={coverUrl} alt={book.title + ' cover'} loading="lazy" onError={() => setFailedUrl(coverUrl)} />
        : <span className="cover-placeholder">
            <span className="placeholder-title">{book.title}</span>
            <span className="placeholder-caption">Cover unavailable</span>
        </span>;
    return <article className="book-card">
        {coverUrl
            ? <a className="cover-wrap" href={coverUrl} target="_blank" rel="noopener noreferrer" aria-label={'Open cover image for ' + book.title}>{cover}</a>
            : <div className="cover-wrap">{cover}</div>}
        <div className="book-details">
            <h2>{book.title}</h2>
            <p className="book-author">{book.author || 'Unknown author'}</p>
            <p className="book-meta">{book.pageCount != null ? book.pageCount + ' pages' : 'Page count unavailable'}</p>
            <div className="book-actions">{children}</div>
        </div>
    </article>;
}
