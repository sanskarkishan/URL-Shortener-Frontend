import ShortenerForm from './components/ShortenerForm';
import './App.css';

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="brand"><span className="brand-icon" aria-hidden="true">↗</span> short<span>link</span></div>
        <span className="header-note">LESS LINK. MORE IMPACT.</span>
      </header>

      <main className="main-content">
        <div className="eyebrow"><span aria-hidden="true" /> THE SIMPLE URL SHORTENER</div>
        <h1>Long links,<br /><span>short stories.</span></h1>
        <p className="intro">Make your links shorter, cleaner, and easier to share. Just paste a URL and we’ll take it from there.</p>

        <ShortenerForm />

        <div className="footnote"><span aria-hidden="true">✦</span> Short links for wherever you’re going.</div>
      </main>
      <footer>MADE FOR SHARING <span>✳</span> BUILT TO BE SIMPLE</footer>
    </div>
  );
}

export default App;
