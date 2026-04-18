import { useState } from 'react';

const DICTIONARY_API = 'https://api.dictionaryapi.dev/api/v2/entries/en';

function App() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const lookup = async (query) => {
    if (!query.trim()) {
      setError('Type a word to look up.');
      setResult(null);
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`${DICTIONARY_API}/${encodeURIComponent(query.toLowerCase())}`);
      const data = await response.json();

      if (!response.ok || data.title === 'No Definitions Found') {
        setError(`No definition found for "${query}".`);
        setResult(null);
      } else {
        setResult(data[0]);
      }
    } catch (e) {
      setError('Network error while looking up the word.');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    lookup(word);
  };

  return (
    <div className="app">
      <header>
        <h1>React Dictionary App</h1>
        <p>Type a word and get definitions powered by dictionaryapi.dev</p>
      </header>

      <form onSubmit={onSubmit} className="search-form">
        <input
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="Enter word..."
          aria-label="Word to look up"
          autoFocus
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="status">Looking up "{word}"...</p>}
      {error && <p className="status error">{error}</p>}

      {result && (
        <article className="card">
          <h2>{result.word}</h2>
          {result.phonetics?.[0]?.text && <p className="phonetic">{result.phonetics[0].text}</p>}

          {result.meanings.map((meaning, i) => (
            <section key={`${meaning.partOfSpeech}-${i}`} className="meaning">
              <h3>{meaning.partOfSpeech}</h3>
              <ol>
                {meaning.definitions.map((def, index) => (
                  <li key={`${i}-${index}`}>
                    <strong>{def.definition}</strong>
                    {def.example && <p className="example">"{def.example}"</p>}
                    {def.synonyms?.length > 0 && <p className="synonyms">Synonyms: {def.synonyms.join(', ')}</p>}
                  </li>
                ))}
              </ol>
            </section>
          ))}

          {result.sourceUrls?.[0] && (
            <p className="source">
              Source: <a href={result.sourceUrls[0]} target="_blank" rel="noreferrer">dictionaryapi.dev</a>
            </p>
          )}
        </article>
      )}
    </div>
  );
}

export default App;
