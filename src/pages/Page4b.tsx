import FloatingHearts from '../components/FloatingHearts';
import SparkleBackground from '../components/SparkleBackground';
import AnimatedButton from '../components/AnimatedButton';
import { Heart } from 'lucide-react';

// Import sticker
import coupleKissOnCheekSticker from '../stickers/9c2a02a1-ef04-47fa-98c9-8eb6bd7f1de7_removalai_preview.png';

interface Page4bProps {
    onYes: () => void;
    onNo: () => void;
}

const reasons = [
    "We make each other laugh 😄",
    "You're my favorite person 💖",
    "We have the best adventures 🌟",
    "You understand me like no one else 🥰",
    "Together, we're unstoppable 💪",
];

export default function Page4b({ onYes, onNo }: Page4bProps) {
    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 bg-gradient-to-br from-pastel-lavender-pale via-pastel-pink-pale to-pastel-cream">
            <FloatingHearts count={18} />
            <SparkleBackground count={25} />

            {/* Sticker decoration */}
            <img
                src={coupleKissOnCheekSticker}
                alt="Cute couple"
                className="absolute bottom-4 right-4 w-28 h-28 md:w-40 md:h-40 object-contain opacity-90 animate-float pointer-events-none z-50"
                style={{ animationDuration: '4s' }}
            />

            <div className="text-center z-10 space-y-8 max-w-2xl">
                <div className="space-y-6">
                    <div className="text-6xl md:text-7xl mb-6 animate-pulse-gentle">
                        🥺
                    </div>

                    <h1 className="font-heading text-4xl md:text-6xl text-pastel-rose font-bold">
                        Are you sure?
                    </h1>

                    <p className="text-xl text-pastel-rose/70 font-script">
                        But think about all the reasons we're perfect together...
                    </p>
                </div>

                {/* Reasons Card */}
                <div className="bg-white/40 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-pastel-pink/30">
                    <h3 className="font-heading text-2xl text-pastel-rose mb-4">Why We're Perfect 💕</h3>
                    <ul className="space-y-3 text-left">
                        {reasons.map((reason, index) => (
                            <li
                                key={index}
                                className="flex items-center gap-3 text-pastel-rose/80 font-script text-lg animate-fadeIn"
                                style={{ animationDelay: `${index * 0.2}s` }}
                            >
                                <Heart size={16} className="text-pastel-pink fill-pastel-pink flex-shrink-0" />
                                {reason}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col md:flex-row gap-6 justify-center pt-4">
                    <AnimatedButton onClick={onYes} variant="primary" size="xl">
                        You're right! Yes! 💖
                    </AnimatedButton>
                    <AnimatedButton onClick={onNo} variant="secondary" size="md">
                        I need more convincing...
                    </AnimatedButton>
                </div>
            </div>
        </div>
    );
}
