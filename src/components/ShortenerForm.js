import { useState } from 'react';
import { shortenUrl } from '../services/urlService';
import './ShortenerForm.css';

function ShortenerForm() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [copyMessage, setCopyMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setShortUrl('');
    setCopyMessage('');

    const input = url.trim();
    let destination;
    try {
      destination = new URL(input);
      if (!['http:', 'https:'].includes(destination.protocol)) {
        throw new Error('Unsupported protocol');
      }
    } catch {
      setError('Enter a valid URL starting with http:// or https://.');
      return;
    }

    setLoading(true);
    try {
      const id = await shortenUrl(input);
      setShortUrl(`${window.location.origin}/${id}`);
    } catch (requestError) {
      setError(requestError.message || 'Unable to reach the backend. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(shortUrl);
      setCopyMessage('Copied to clipboard!');
    } catch {
      setCopyMessage('Could not copy automatically. Select the link and copy it manually.');
    }
  }

  return (
    <section className="shortener-card" aria-label="Shorten a URL">
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="url">Your long URL</label>
        <div className="input-row">
          <input
            id="url"
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com/your-long-link"
            autoComplete="url"
            aria-describedby={error ? 'form-error' : undefined}
            aria-invalid={Boolean(error)}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Shortening...' : 'Shorten URL'} <span aria-hidden="true">↗</span>
          </button>
        </div>
        {error && <p className="error-message" id="form-error" role="alert">{error}</p>}
      </form>

      {shortUrl && (
        <div className="result" aria-live="polite">
          <div className="result-label"><span aria-hidden="true">✓</span> YOUR SHORT LINK IS READY</div>
          <div className="result-row">
            <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
            <button type="button" className="copy-button" onClick={handleCopy}>Copy link</button>
          </div>
          {copyMessage && <p className="copy-message" role="status">{copyMessage}</p>}
        </div>
      )}
    </section>
  );
}

export default ShortenerForm;
