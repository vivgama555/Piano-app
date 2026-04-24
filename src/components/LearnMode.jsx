import { useState, useEffect, useRef, useCallback } from 'react';
import Piano from './Piano';
import StarBurst from './StarBurst';
import { playNote, playSuccess, playWrong } from '../audio';

export default function LearnMode({ song, onBack, onComplete }) {
  const [step, setStep] = useState(0);
  const [burst, setBurst] = useState(0);
  const [shake, setShake] = useState(false);
  const [preview, setPreview] = useState(false);
  const [message, setMessage] = useState(`Play: ${song.notes[0].note.replace('#', '♯').replace(/\d/, '')}`);
  const previewRef = useRef(null);

  const currentNote = song.notes[step]?.note;

  const handlePreview = useCallback(() => {
    if (previewRef.current) return;
    setPreview(true);
    let i = 0;
    function playNext() {
      if (i >= song.notes.length) {
        setPreview(false);
        previewRef.current = null;
        return;
      }
      const n = song.notes[i];
      playNote(n.note, n.dur);
      i++;
      previewRef.current = setTimeout(playNext, n.dur * 1000 + 120);
    }
    playNext();
  }, [song]);

  useEffect(() => {
    return () => {
      if (previewRef.current) clearTimeout(previewRef.current);
    };
  }, []);

  function handlePress(note) {
    if (preview) return;
    if (note === currentNote) {
      const next = step + 1;
      if (next >= song.notes.length) {
        setMessage('🎉 Amazing! You did it!');
        setBurst((b) => b + 1);
        playSuccess();
        setTimeout(() => onComplete(song.id), 2000);
      } else {
        setStep(next);
        const label = song.notes[next].note.replace('#', '♯').replace(/\d/, '');
        setMessage(`Great! Now play: ${label}`);
        setBurst((b) => b + 1);
      }
    } else {
      setShake(true);
      playWrong();
      setTimeout(() => setShake(false), 400);
    }
  }

  const progress = Math.round((step / song.notes.length) * 100);

  return (
    <div>
      <StarBurst trigger={burst} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
        <button onClick={onBack} style={backBtnStyle}>← Songs</button>
        <h2 style={{ color: '#fff', margin: 0, fontSize: 22, textShadow: '0 2px 6px rgba(0,0,0,0.3)' }}>
          {song.emoji} {song.title}
        </h2>
        <button onClick={handlePreview} disabled={preview} style={previewBtnStyle}>
          {preview ? '🎵 Playing…' : '▶ Hear it'}
        </button>
      </div>

      {/* Progress bar */}
      <div style={{ margin: '0 16px 16px', background: 'rgba(255,255,255,0.2)', borderRadius: 20, height: 18, overflow: 'hidden' }}>
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #FFD700, #FF6B6B)',
          borderRadius: 20,
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Note strip */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '0 16px 16px', scrollbarWidth: 'none' }}>
        {song.notes.map((n, i) => {
          const label = n.note.replace('#', '♯').replace(/\d/, '');
          return (
            <div key={i} style={{
              minWidth: 42,
              height: 42,
              borderRadius: 10,
              background: i < step
                ? '#6BCB77'
                : i === step
                ? song.color
                : 'rgba(255,255,255,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 'bold',
              fontSize: 13,
              border: i === step ? '3px solid #fff' : '2px solid transparent',
              transition: 'all 0.2s',
              flexShrink: 0,
            }}>
              {i < step ? '✓' : label}
            </div>
          );
        })}
      </div>

      {/* Message */}
      <div style={{
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        textShadow: '0 2px 8px rgba(0,0,0,0.3)',
        marginBottom: 16,
        animation: shake ? 'shake 0.4s' : 'none',
      }}>
        {message}
      </div>

      <Piano highlightNote={currentNote} onPress={handlePress} />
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

const previewBtnStyle = {
  marginLeft: 'auto',
  background: 'rgba(255,255,255,0.25)',
  border: '2px solid rgba(255,255,255,0.5)',
  borderRadius: 12,
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 14,
  padding: '6px 14px',
  cursor: 'pointer',
};
