import { useState } from 'react';
import './App.css';

// Get API URL from environment variable
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

function App() {
  const [question, setQuestion] = useState('');
  const [loadingPrompt, setLoadingPrompt] = useState(false);
  const [loadingStats, setLoadingStats] = useState(false);
  const [promptResult, setPromptResult] = useState(null);
  const [statsResult, setStatsResult] = useState(null);
  const [error, setError] = useState(null);

  const askQuestion = async () => {
    if (!question.trim()) {
      alert('Please enter a question');
      return;
    }

    setLoadingPrompt(true);
    setError(null);
    setPromptResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/prompt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      setPromptResult(data);
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setLoadingPrompt(false);
    }
  };

  const getStats = async () => {
    setLoadingStats(true);
    setError(null);
    setStatsResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/stats`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      setStatsResult(data);
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setLoadingStats(false);
    }
  };

  return (
    <div className="App">
      <h1>TED Talk RAG System</h1>
      <p>Simple API Testing Interface</p>

      <div className="section">
        <h2>GET /api/stats</h2>
        <button onClick={getStats} disabled={loadingStats}>
          {loadingStats ? 'Loading...' : 'Get Stats'}
        </button>
      </div>

      {statsResult && (
        <div className="result-box">
          <h3>Response from GET /api/stats</h3>
          <pre>{JSON.stringify(statsResult, null, 2)}</pre>
        </div>
      )}

      <div className="section">
        <h2>POST /api/prompt</h2>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter your question here..."
          rows="3"
          disabled={loadingPrompt}
        />
        <button onClick={askQuestion} disabled={loadingPrompt}>
          {loadingPrompt ? 'Loading...' : 'Send Question'}
        </button>
      </div>

      {error && (
        <div className="result-box error">
          <h3>Error</h3>
          <pre>{error}</pre>
        </div>
      )}

      {promptResult && (
        <div className="result-box">
          <h3>Response from POST /api/prompt</h3>
          <pre>{JSON.stringify(promptResult, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;