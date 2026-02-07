import { useMemo } from 'react';
import { Heart } from 'lucide-react';

interface FallingHeartsProps {
    count?: number;
}

export default function FallingHearts({ count = 25 }: FallingHeartsProps) {
    const hearts = useMemo(() => {
        return Array.from({ length: count }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 3,
            duration: 4 + Math.random() * 4,
            size: 16 + Math.random() * 32,
            rotation: Math.random() * 360,
            color: [
                'text-pastel-pink',
                'text-pastel-rose',
                'text-pastel-lavender',
                'text-pastel-peach',
                'text-red-400',
            ][Math.floor(Math.random() * 5)],
            opacity: 0.5 + Math.random() * 0.5,
        }));
    }, [count]);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className={`absolute ${heart.color}`}
                    style={{
                        left: `${heart.left}%`,
                        top: '-50px',
                        opacity: heart.opacity,
                        animation: `rain ${heart.duration}s linear infinite`,
                        animationDelay: `${heart.delay}s`,
                    }}
                >
                    <Heart
                        size={heart.size}
                        className="fill-current"
                        style={{
                            transform: `rotate(${heart.rotation}deg)`,
                            animation: `spinning-hearts ${heart.duration / 2}s linear infinite`,
                        }}
                    />
                </div>
            ))}
        </div>
    );
}
