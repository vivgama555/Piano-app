import { useState } from 'react';
import SongPicker from './components/SongPicker';
import LearnMode from './components/LearnMode';
import FreePlay from './components/FreePlay';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [activeSong, setActiveSong] = useState(null);
  const [completed, setCompleted] = useState(new Set());

  function handleSelectSong(song) {
    setActiveSong(song);
    setScreen('learn');
  }

  function handleComplete(songId) {
    setCompleted((prev) => new Set([...prev, songId]));
    setScreen('home');
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)', paddingBottom: 40 }}>
      {screen === 'home' && (
        <div style={{ textAlign: 'center', padding: '28px 16px 8px' }}>
          <div style={{ fontSize: 52 }}>🎹</div>
          <h1 style={{ color: '#fff', fontSize: 36, margin: '8px 0 4px', textShadow: '0 3px 12px rgba(0,0,0,0.3)', fontFamily: 'Georgia, serif' }}>
            Piano Pals!
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16, margin: '0 0 20px' }}>
            Learn to play songs on the piano 🎵
          </p>
          {completed.size > 0 && (
            <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '6px 18px', color: '#fff', fontSize: 15, marginBottom: 12 }}>
              ⭐ {completed.size} song{completed.size > 1 ? 's' : ''} learned!
            </div>
          )}
          <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button
              onClick={() => setScreen('free')}
              style={{
                background: 'linear-gradient(135deg, #f093fb, #f5576c)',
                border: '3px solid rgba(255,255,255,0.6)',
                borderRadius: 18,
                color: '#fff',
                fontSize: 18,
                fontWeight: 'bold',
                padding: '12px 28px',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
                transition: 'transform 0.1s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              🎹 Free Play
            </button>
          </div>
        </div>
      )}

      {screen === 'home' && (
        <SongPicker onSelect={handleSelectSong} completed={completed} />
      )}

      {screen === 'learn' && activeSong && (
        <LearnMode
          song={activeSong}
          onBack={() => setScreen('home')}
          onComplete={handleComplete}
        />
      )}

      {screen === 'free' && (
        <FreePlay onBack={() => setScreen('home')} />
      )}
    </div>
  );
}
