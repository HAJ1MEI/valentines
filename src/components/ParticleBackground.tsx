import { useMemo } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface ParticleBackgroundProps {
    heartCount?: number;
    sparkleCount?: number;
}

export default function ParticleBackground({ heartCount = 15, sparkleCount = 20 }: ParticleBackgroundProps) {
    const particles = useMemo(() => {
        const hearts = Array.from({ length: heartCount }).map((_, i) => ({
            id: `heart-${i}`,
            type: 'heart' as const,
            left: Math.random() * 100,
            top: Math.random() * 100,
            size: 12 + Math.random() * 24,
            delay: Math.random() * 4,
            duration: 6 + Math.random() * 6,
            zIndex: Math.floor(Math.random() * 3),
            opacity: 0.2 + Math.random() * 0.4,
            color: [
                'text-pastel-pink',
                'text-pastel-rose',
                'text-pastel-lavender',
                'text-pastel-peach',
            ][Math.floor(Math.random() * 4)],
        }));

        const sparkles = Array.from({ length: sparkleCount }).map((_, i) => ({
            id: `sparkle-${i}`,
            type: 'sparkle' as const,
            left: Math.random() * 100,
            top: Math.random() * 100,
            size: 8 + Math.random() * 16,
            delay: Math.random() * 3,
            duration: 2 + Math.random() * 2,
            zIndex: Math.floor(Math.random() * 3) + 1,
            opacity: 0.3 + Math.random() * 0.5,
            color: 'text-yellow-300',
        }));

        return [...hearts, ...sparkles];
    }, [heartCount, sparkleCount]);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className={`absolute ${particle.color}`}
                    style={{
                        left: `${particle.left}%`,
                        top: `${particle.top}%`,
                        zIndex: particle.zIndex,
                        opacity: particle.opacity,
                        animation: particle.type === 'heart'
                            ? `float ${particle.duration}s ease-in-out infinite`
                            : `twinkle ${particle.duration}s ease-in-out infinite`,
                        animationDelay: `${particle.delay}s`,
                    }}
                >
                    {particle.type === 'heart' ? (
                        <Heart size={particle.size} className="fill-current" />
                    ) : (
                        <Sparkles size={particle.size} />
                    )}
                </div>
            ))}
        </div>
    );
}
