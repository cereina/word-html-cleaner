import { useState } from 'react';
import './App.css';
import { cleanWordHtmlFromString, copyToClipboard } from './cleanWordHtml';

function App() {
  const [inputHtml, setInputHtml] = useState('');
  const [outputHtml, setOutputHtml] = useState('');

  const handleCleanHtml = async () => {
    const cleanedHtml = cleanWordHtmlFromString(inputHtml);

    setOutputHtml(cleanedHtml);

    await copyToClipboard(cleanedHtml);

    alert('Cleaned HTML copied to clipboard!');
  };

  return (
    <main className="container">
      <h1>Word HTML Cleaner</h1>

      <p>Paste your Word HTML below, then click Clean HTML.</p>

      <label htmlFor="inputHtml">Original Word HTML</label>
      <textarea
        id="inputHtml"
        value={inputHtml}
        onChange={(e) => setInputHtml(e.target.value)}
        placeholder="Paste Word HTML here..."
      />

      <button onClick={handleCleanHtml}>Clean HTML</button>

      <label htmlFor="outputHtml">Cleaned HTML</label>
      <textarea
        id="outputHtml"
        value={outputHtml}
        readOnly
        placeholder="Cleaned HTML will appear here..."
      />
    </main>
  );
}

export default App;