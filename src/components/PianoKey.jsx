import { useState } from 'react';
import { playNote } from '../audio';

export default function PianoKey({ note, label, isBlack, color, highlight, onPress }) {
  const [pressed, setPressed] = useState(false);

  function handlePress() {
    setPressed(true);
    playNote(note);
    onPress?.(note);
    setTimeout(() => setPressed(false), 180);
  }

  if (isBlack) {
    return (
      <div
        onMouseDown={handlePress}
        onTouchStart={(e) => { e.preventDefault(); handlePress(); }}
        style={{
          width: 38,
          height: 120,
          background: highlight
            ? highlight
            : pressed
            ? '#555'
            : '#1a1a2e',
          border: '2px solid #000',
          borderRadius: '0 0 8px 8px',
          cursor: 'pointer',
          position: 'absolute',
          zIndex: 2,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: 8,
          transform: pressed ? 'scaleY(1.03)' : 'scaleY(1)',
          transition: 'all 0.08s',
          boxShadow: pressed
            ? 'inset 0 -2px 4px rgba(0,0,0,0.8)'
            : '2px 4px 8px rgba(0,0,0,0.6)',
        }}
      >
        {highlight && (
          <span style={{ fontSize: 11, color: '#fff', fontWeight: 'bold', textShadow: '0 1px 2px #000' }}>
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      onMouseDown={handlePress}
      onTouchStart={(e) => { e.preventDefault(); handlePress(); }}
      style={{
        width: 58,
        height: 200,
        background: highlight
          ? highlight
          : pressed
          ? '#e0e0e0'
          : '#fff',
        border: '2px solid #ccc',
        borderRadius: '0 0 12px 12px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: 10,
        transition: 'all 0.08s',
        transform: pressed ? 'scaleY(1.02)' : 'scaleY(1)',
        boxShadow: pressed
          ? 'inset 0 -3px 6px rgba(0,0,0,0.15)'
          : '2px 6px 10px rgba(0,0,0,0.15)',
        userSelect: 'none',
      }}
    >
      <span style={{
        fontSize: 13,
        fontWeight: 'bold',
        color: highlight ? '#fff' : '#888',
        textShadow: highlight ? '0 1px 3px rgba(0,0,0,0.5)' : 'none',
      }}>
        {label}
      </span>
    </div>
  );
}
