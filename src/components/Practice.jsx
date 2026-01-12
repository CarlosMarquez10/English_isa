import { useState, useEffect } from 'react';

export default function Practice({ words }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledWords, setShuffledWords] = useState([]);

  useEffect(() => {
    setShuffledWords([...words].sort(() => Math.random() - 0.5));
  }, [words]);

  if (shuffledWords.length === 0) return <div>Loading...</div>;

  const currentWord = shuffledWords[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % shuffledWords.length);
    }, 200);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const speak = (e, text) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="practice-container">
      <div className="progress-container">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentIndex + 1) / shuffledWords.length) * 100}%` }}
          ></div>
        </div>
        <span className="progress-text">
          {currentIndex + 1} / {shuffledWords.length}
        </span>
      </div>

      <div className="card-container" onClick={handleFlip}>
        <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
          <div className="front">
            {currentWord.image && (
              <img src={currentWord.image} alt="Hint" className="card-image" />
            )}
            <h3>Translate this:</h3>
            <div className="word-row">
              <p className="word">{currentWord.english}</p>
              <button
                className="audio-btn"
                onClick={(e) => speak(e, currentWord.english)}
                title="Listen"
              >
                🔊
              </button>
            </div>
            <span className="hint">Click to reveal</span>
          </div>
          <div className="back">
            <h3>Spanish:</h3>
            <p className="word">{currentWord.spanish}</p>
            <div className="word-row">
              <p className="example">"{currentWord.example}"</p>
              <button
                className="audio-btn"
                onClick={(e) => speak(e, currentWord.example)}
                title="Listen to example"
              >
                🔊
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="controls">
        <button className="btn btn-secondary" onClick={() => setShuffledWords([...words].sort(() => Math.random() - 0.5))}>
          Shuffle
        </button>
        <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); handleNext(); }}>
          Next Word
        </button>
      </div>

      <style>{`
        .practice-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          max-width: 600px;
          margin: 0 auto;
          width: 100%;
        }

        .progress-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .progress-bar {
          width: 100%;
          height: 6px;
          background-color: var(--surface-color);
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
          transition: width 0.3s ease;
        }

        .progress-text {
          color: var(--text-muted);
          font-size: 0.9rem;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
        }

        .card-container {
          perspective: 1000px;
          width: 100%;
          height: 400px; /* Increased height for images */
          cursor: pointer;
        }

        .flashcard {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.6s;
          transform-style: preserve-3d;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-lg);
        }

        .flashcard.flipped {
          transform: rotateY(180deg);
        }

        .front, .back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background-color: var(--surface-color);
          border-radius: var(--border-radius);
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .back {
          transform: rotateY(180deg);
          background: linear-gradient(135deg, var(--surface-color), rgba(99, 102, 241, 0.1));
        }

        .card-image {
          max-width: 100%;
          max-height: 150px;
          object-fit: contain;
          border-radius: 8px;
          margin-bottom: 1rem;
        }

        .word {
          font-size: 2.5rem;
          font-weight: 800;
          margin: 1rem 0;
          background: linear-gradient(to right, #fff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hint {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-top: auto;
        }

        .example {
          font-style: italic;
          color: var(--text-muted);
          margin-top: 1rem;
        }

        .controls {
          display: flex;
          gap: 1rem;
          width: 100%;
          justify-content: center;
        }

        .audio-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.5rem;
          color: var(--primary-color);
          padding: 0.5rem;
          border-radius: 50%;
          transition: background-color 0.2s;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-left: 0.5rem;
        }

        .audio-btn:hover {
          background-color: rgba(99, 102, 241, 0.1);
        }

        .word-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
      `}</style>
    </div>
  );
}
