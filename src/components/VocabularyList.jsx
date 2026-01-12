export default function VocabularyList({ words }) {
  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="list-container">
      <div className="grid">
        {words.map((word) => (
          <div key={word.id} className="word-card">
            {word.image && (
              <div className="image-container">
                <img src={word.image} alt={word.english} className="word-image" />
              </div>
            )}
            <div className="word-header">
              <span className="english">{word.english}</span>
              <button
                className="audio-btn"
                onClick={() => speak(word.english)}
                title="Listen"
              >
                🔊
              </button>
              <span className="arrow">→</span>
              <span className="spanish">{word.spanish}</span>
            </div>
            <div className="word-row">
              <p className="example">"{word.example}"</p>
              <button
                className="audio-btn"
                onClick={() => speak(word.example)}
                title="Listen to example"
              >
                🔊
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .list-container {
          width: 100%;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .word-card {
          background-color: var(--surface-color);
          padding: 1.5rem;
          border-radius: var(--border-radius);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: transform 0.2s;
          display: flex;
          flex-direction: column;
        }

        .word-card:hover {
          transform: translateY(-3px);
          border-color: rgba(99, 102, 241, 0.3);
        }

        .image-container {
          width: 100%;
          height: 150px;
          margin-bottom: 1rem;
          border-radius: 8px;
          overflow: hidden;
          background-color: rgba(0,0,0,0.2);
        }

        .word-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .word-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          font-size: 1.25rem;
          font-weight: 700;
        }

        .audio-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
          color: var(--primary-color);
          padding: 0.25rem;
          border-radius: 50%;
          transition: background-color 0.2s;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .audio-btn:hover {
          background-color: rgba(99, 102, 241, 0.1);
        }

        .english {
          color: var(--text-color);
        }

        .spanish {
          color: var(--primary-color);
        }

        .arrow {
          color: var(--text-muted);
          font-size: 1rem;
        }

        .example {
          color: var(--text-muted);
          font-style: italic;
          font-size: 0.9rem;
          margin-top: auto;
        }

        .word-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: auto;
        }
      `}</style>
    </div>
  );
}
