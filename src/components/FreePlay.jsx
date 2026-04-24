import { useState } from 'react';
import Piano from './Piano';

const EMOJIS = ['🎵', '🎶', '🌈', '⭐', '🎉', '💫', '🎸', '🎹'];

export default function FreePlay({ onBack }) {
  const [lastNote, setLastNote] = useState('');
  const [floaters, setFloaters] = useState([]);

  function handlePress(note) {
    setLastNote(note);
    const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const f = { id: Date.now(), emoji, x: Math.random() * 80 + 10 };
    setFloaters((prev) => [...prev.slice(-10), f]);
    setTimeout(() => setFloaters((prev) => prev.filter((p) => p.id !== f.id)), 1400);
  }

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
        <button onClick={onBack} style={backBtnStyle}>← Songs</button>
        <h2 style={{ color: '#fff', margin: 0, fontSize: 22, textShadow: '0 2px 6px rgba(0,0,0,0.3)' }}>
          🎹 Free Play
        </h2>
      </div>

      <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.8)', fontSize: 18, marginBottom: 12 }}>
        Play anything you like!
      </div>

      {lastNote && (
        <div style={{ textAlign: 'center', fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 8, letterSpacing: 2 }}>
          {lastNote.replace('#', '♯')}
        </div>
      )}

      {/* Floating emojis */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50 }}>
        {floaters.map((f) => (
          <span
            key={f.id}
            style={{
              position: 'absolute',
              left: `${f.x}%`,
              bottom: '35%',
              fontSize: 32,
              animation: 'floatUp 1.4s ease-out forwards',
            }}
          >
            {f.emoji}
          </span>
        ))}
      </div>

      <Piano onPress={handlePress} colorMode />
    </div>
  );
}

const backBtnStyle = {
  background: 'rgba(255,255,255,0.25)',
  border: '2px solid rgba(255,255,255,0.5)',
  borderRadius: 12,
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 15,
  padding: '6px 14px',
  cursor: 'pointer',
};
