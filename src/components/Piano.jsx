import PianoKey from './PianoKey';
import { KEY_COLORS } from '../songs';

// Two octaves: C4-B5
const WHITE_KEYS = [
  { note: 'C4', label: 'C' },
  { note: 'D4', label: 'D' },
  { note: 'E4', label: 'E' },
  { note: 'F4', label: 'F' },
  { note: 'G4', label: 'G' },
  { note: 'A4', label: 'A' },
  { note: 'B4', label: 'B' },
  { note: 'C5', label: 'C' },
  { note: 'D5', label: 'D' },
  { note: 'E5', label: 'E' },
  { note: 'F5', label: 'F' },
  { note: 'G5', label: 'G' },
  { note: 'A5', label: 'A' },
  { note: 'B5', label: 'B' },
];

// offset from left in white-key widths (60px each)
const BLACK_KEYS = [
  { note: 'C#4', label: 'C#', offset: 0.7 },
  { note: 'D#4', label: 'D#', offset: 1.7 },
  { note: 'F#4', label: 'F#', offset: 3.7 },
  { note: 'G#4', label: 'G#', offset: 4.7 },
  { note: 'A#4', label: 'A#', offset: 5.7 },
  { note: 'C#5', label: 'C#', offset: 7.7 },
  { note: 'D#5', label: 'D#', offset: 8.7 },
  { note: 'F#5', label: 'F#', offset: 10.7 },
  { note: 'G#5', label: 'G#', offset: 11.7 },
  { note: 'A#5', label: 'A#', offset: 12.7 },
];

export default function Piano({ highlightNote, onPress, colorMode }) {
  const KEY_WIDTH = 60;

  return (
    <div style={{
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      padding: '0 16px 24px',
    }}>
      <div style={{ position: 'relative', display: 'flex' }}>
        {WHITE_KEYS.map((k, i) => (
          <div key={k.note} style={{ position: 'relative' }}>
            <PianoKey
              note={k.note}
              label={k.label}
              isBlack={false}
              highlight={
                highlightNote === k.note
                  ? KEY_COLORS[i % KEY_COLORS.length]
                  : colorMode
                  ? KEY_COLORS[i % KEY_COLORS.length] + '55'
                  : null
              }
              onPress={onPress}
            />
          </div>
        ))}
        {BLACK_KEYS.map((k) => (
          <div
            key={k.note}
            style={{
              position: 'absolute',
              left: k.offset * KEY_WIDTH + KEY_WIDTH / 2 - 19,
              top: 0,
            }}
          >
            <PianoKey
              note={k.note}
              label={k.label}
              isBlack
              highlight={highlightNote === k.note ? '#ff6b6b' : null}
              onPress={onPress}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
