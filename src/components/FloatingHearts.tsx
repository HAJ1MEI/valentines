import { Heart } from 'lucide-react';
import { useMemo } from 'react';

interface FloatingHeartsProps {
  count?: number;
}

export default function FloatingHearts({ count = 10 }: FloatingHeartsProps) {
  const hearts = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100, // Random position on screen
      delay: Math.random() * 3,
      duration: 4 + Math.random() * 4,
      size: 16 + Math.random() * 32,
      opacity: 0.3 + Math.random() * 0.4,
      color: [
        'text-pastel-pink',
        'text-pastel-rose',
        'text-pastel-lavender',
        'text-pastel-peach',
      ][Math.floor(Math.random() * 4)],
    }));
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.left}%`,
            top: `${heart.top}%`,
            opacity: heart.opacity,
            animation: `float ${heart.duration}s ease-in-out infinite`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart
            size={heart.size}
            className={`${heart.color} fill-current`}
          />
        </div>
      ))}
    </div>
  );
}
