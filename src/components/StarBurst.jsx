import { useEffect, useState } from 'react';

export default function StarBurst({ trigger }) {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    if (!trigger) return;
    const newStars = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 10,
      emoji: ['⭐', '🌟', '✨', '💫'][Math.floor(Math.random() * 4)],
      size: Math.random() * 20 + 20,
      delay: Math.random() * 400,
    }));
    setStars(newStars);
    const t = setTimeout(() => setStars([]), 1800);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100 }}>
      {stars.map((s) => (
        <span
          key={s.id}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: s.size,
            animation: `starPop 1.5s ${s.delay}ms ease-out forwards`,
          }}
        >
          {s.emoji}
        </span>
      ))}
    </div>
  );
}
