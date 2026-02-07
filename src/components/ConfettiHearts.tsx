import { useMemo } from 'react';
import { Heart } from 'lucide-react';

interface ConfettiHeartsProps {
    count?: number;
}

interface ConfettiPiece {
    id: number;
    left: number;
    delay: number;
    duration: number;
    size: number;
    color: string;
    rotation: number;
    type: 'heart' | 'confetti';
    opacity: number;
}

export default function ConfettiHearts({ count = 100 }: ConfettiHeartsProps) {
    const pieces = useMemo(() => {
        return Array.from({ length: count }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 0.8,
            duration: 3 + Math.random() * 3,
            size: 8 + Math.random() * 16,
            color: [
                'bg-pastel-pink',
                'bg-pastel-rose',
                'bg-pastel-lavender',
                'bg-pastel-peach',
                'bg-pastel-mint',
                'bg-red-400',
                'bg-pink-400',
            ][Math.floor(Math.random() * 7)],
            rotation: Math.random() * 360,
            type: (Math.random() > 0.4 ? 'heart' : 'confetti') as 'heart' | 'confetti',
            opacity: 0.7 + Math.random() * 0.3,
        })) as ConfettiPiece[];
    }, [count]);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {pieces.map((piece) => (
                <div
                    key={piece.id}
                    className="absolute"
                    style={{
                        left: `${piece.left}%`,
                        top: '-30px',
                        animation: `fall ${piece.duration}s linear forwards`,
                        animationDelay: `${piece.delay}s`,
                        opacity: piece.opacity,
                    }}
                >
                    {piece.type === 'heart' ? (
                        <Heart
                            size={piece.size}
                            className={`${piece.color.replace('bg-', 'text-')} fill-current`}
                            style={{
                                transform: `rotate(${piece.rotation}deg)`,
                                animation: `spinning-hearts ${piece.duration}s linear infinite`,
                            }}
                        />
                    ) : (
                        <div
                            className={`${piece.color} rounded-full`}
                            style={{
                                width: `${piece.size}px`,
                                height: `${piece.size}px`,
                                transform: `rotate(${piece.rotation}deg)`,
                            }}
                        />
                    )}
                </div>
            ))}
        </div>
    );
}
