import { useState, useEffect } from 'react';
import Practice from './components/Practice';
import VocabularyList from './components/VocabularyList';
import UploadManager from './components/UploadManager';
import { initialWords } from './data/initialWords';

function App() {
  const [view, setView] = useState('practice'); // 'practice', 'list', 'upload'
  const [words, setWords] = useState(() => {
    const saved = localStorage.getItem('isa-english-words');
    return saved ? JSON.parse(saved) : initialWords;
  });

  useEffect(() => {
    localStorage.setItem('isa-english-words', JSON.stringify(words));
  }, [words]);

  const handleAddWords = (newWords) => {
    // Merge new words with existing ones, avoiding duplicates by ID if possible, 
    // but since IDs might conflict, we'll generate new IDs or just append.
    // For simplicity, we'll append and assign new IDs based on current length + index.
    const startingId = words.length > 0 ? Math.max(...words.map(w => w.id)) + 1 : 1;
    const processedWords = newWords.map((w, index) => ({
      ...w,
      id: startingId + index,
      image: w.image || null // Ensure image property exists
    }));
    setWords(prev => [...prev, ...processedWords]);
  };

  const handleUpdateWordImage = (id, imageSrc) => {
    setWords(prev => prev.map(w => w.id === id ? { ...w, image: imageSrc } : w));
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset to the initial vocabulary? All custom words will be lost.')) {
      setWords(initialWords);
    }
  };

  return (
    <>
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">✨</span>
            <h1>Isa English</h1>
          </div>
          <nav>
            <button
              className={`nav-btn ${view === 'practice' ? 'active' : ''}`}
              onClick={() => setView('practice')}
            >
              Practice
            </button>
            <button
              className={`nav-btn ${view === 'list' ? 'active' : ''}`}
              onClick={() => setView('list')}
            >
              Vocabulary List <span className="badge">{words.length}</span>
            </button>
            <button
              className={`nav-btn ${view === 'upload' ? 'active' : ''}`}
              onClick={() => setView('upload')}
            >
              Manage & Upload
            </button>
          </nav>
        </div>
      </header>

      <main className="container fade-in">
        <div className="content-header">
          <h2>
            {view === 'practice' && 'Practice Mode'}
            {view === 'list' && 'My Vocabulary'}
            {view === 'upload' && 'Manage Content'}
          </h2>
          <p className="subtitle">
            {view === 'practice' && 'Test your knowledge with flashcards'}
            {view === 'list' && 'Review all the words and phrases you are learning'}
            {view === 'upload' && 'Upload Excel files and add images to your words'}
          </p>
        </div>

        {view === 'practice' && <Practice words={words} />}
        {view === 'list' && <VocabularyList words={words} />}
        {view === 'upload' && (
          <UploadManager
            words={words}
            onAddWords={handleAddWords}
            onUpdateImage={handleUpdateWordImage}
            onReset={handleReset}
          />
        )}
      </main>

      <style>{`
        .app-header {
          background-color: rgba(30, 41, 59, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo h1 {
          font-size: 1.5rem;
          margin: 0;
        }

        .logo-icon {
          font-size: 1.5rem;
        }

        nav {
          display: flex;
          gap: 0.5rem;
          background-color: rgba(255, 255, 255, 0.05);
          padding: 0.25rem;
          border-radius: 12px;
        }

        .nav-btn {
          background: transparent;
          color: var(--text-muted);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .nav-btn:hover {
          color: var(--text-color);
        }

        .nav-btn.active {
          background-color: var(--surface-color);
          color: var(--primary-color);
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .badge {
          background-color: var(--primary-color);
          color: white;
          padding: 0.1rem 0.4rem;
          border-radius: 12px;
          font-size: 0.75rem;
          margin-left: 0.5rem;
          vertical-align: middle;
        }

        .content-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .subtitle {
          color: var(--text-muted);
          font-size: 1.1rem;
        }

        @media (max-width: 600px) {
          .header-content {
            flex-direction: column;
            gap: 1rem;
          }
          
          .nav-btn {
            font-size: 0.8rem;
            padding: 0.5rem 0.75rem;
          }
        }
      `}</style>
    </>
  );
}

export default App;
