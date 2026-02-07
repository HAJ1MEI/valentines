import { useMemo } from 'react';

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  rotation: number;
}

export default function Confetti() {
  const pieces = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 2,
      size: 8 + Math.random() * 12,
      color: [
        'bg-pastel-pink',
        'bg-pastel-rose',
        'bg-pastel-lavender',
        'bg-pastel-peach',
        'bg-pastel-mint',
      ][Math.floor(Math.random() * 5)],
      rotation: Math.random() * 360,
    })) as ConfettiPiece[];
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className={`absolute ${piece.color} rounded-full`}
          style={{
            left: `${piece.left}%`,
            top: '-20px',
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            animation: `fall ${piece.duration}s linear forwards`,
            animationDelay: `${piece.delay}s`,
            transform: `rotate(${piece.rotation}deg)`,
            opacity: 0.8,
          }}
        />
      ))}
    </div>
  );
}
