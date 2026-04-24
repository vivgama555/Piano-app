import { SONGS } from '../songs';

export default function SongPicker({ onSelect, completed }) {
  return (
    <div style={{ padding: '20px 16px' }}>
      <h2 style={{ textAlign: 'center', color: '#fff', fontSize: 26, margin: '0 0 20px', textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
        🎵 Pick a Song!
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
        {SONGS.map((song) => (
          <button
            key={song.id}
            onClick={() => onSelect(song)}
            style={{
              background: song.color,
              border: '4px solid rgba(255,255,255,0.6)',
              borderRadius: 20,
              padding: '16px 24px',
              cursor: 'pointer',
              fontSize: 18,
              fontWeight: 'bold',
              color: '#fff',
              textShadow: '0 1px 4px rgba(0,0,0,0.3)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
              transform: 'scale(1)',
              transition: 'transform 0.1s',
              minWidth: 160,
              position: 'relative',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.07)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <div style={{ fontSize: 36 }}>{song.emoji}</div>
            <div>{song.title}</div>
            {completed.has(song.id) && (
              <div style={{ position: 'absolute', top: -10, right: -10, fontSize: 24 }}>⭐</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
