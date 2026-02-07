import { useState, useEffect } from 'react';
import FloatingHearts from '../components/FloatingHearts';
import SparkleBackground from '../components/SparkleBackground';
import AnimatedButton from '../components/AnimatedButton';
import { HeartCrack } from 'lucide-react';

interface Page4cProps {
    onYes: () => void;
    onQuiz: () => void;
}

export default function Page4c({ onYes, onQuiz }: Page4cProps) {
    const [showDrama, setShowDrama] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowDrama(true), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 bg-gradient-to-br from-pastel-pink-pale via-pastel-lavender-pale to-pastel-peach-pale">
            <FloatingHearts count={20} />
            <SparkleBackground count={15} />

            <div className="text-center z-10 space-y-8 max-w-2xl">
                <div className="space-y-6">
                    {/* Animated broken heart */}
                    <div className="relative inline-block">
                        <HeartCrack
                            size={80}
                            className="text-pastel-rose mx-auto animate-pulse-gentle"
                            style={{
                                filter: 'drop-shadow(0 0 20px rgba(255,105,180,0.5))',
                            }}
                        />
                        {showDrama && (
                            <div className="absolute -top-2 -right-2 text-2xl animate-bounce">
                                💔
                            </div>
                        )}
                    </div>

                    <h1 className="font-heading text-4xl md:text-6xl text-pastel-rose font-bold">
                        My heart is breaking...
                    </h1>

                    <div className="space-y-2">
                        <p className="text-xl md:text-2xl text-pastel-rose/70 font-script animate-fadeIn">
                            *dramatically clutches chest*
                        </p>

                        {showDrama && (
                            <p className="text-lg text-pastel-rose/60 font-script animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                                How could you do this to me? 😭
                            </p>
                        )}
                    </div>

                    <p className="text-lg text-pastel-rose/80 font-script bg-white/30 backdrop-blur-sm rounded-2xl p-4 inline-block">
                        But wait... there's still hope! 🌈✨
                    </p>
                </div>

                <div className="flex flex-col gap-4 justify-center pt-4">
                    <AnimatedButton onClick={onYes} variant="primary" size="xl">
                        Okay okay, YES! Fix my heart! 💝
                    </AnimatedButton>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pastel-lavender/20 to-transparent" />
                        <p className="text-sm text-pastel-rose/60 font-script py-2">— or —</p>
                    </div>

                    <button
                        onClick={onQuiz}
                        className="px-8 py-4 text-base font-semibold rounded-full 
              bg-gradient-to-r from-pastel-lavender-light to-pastel-peach-light 
              text-pastel-rose shadow-md hover:shadow-xl hover:scale-105 
              active:scale-95 transition-all duration-300 cursor-pointer
              border border-pastel-pink/30"
                    >
                        📝 Pass the Quiz to say No
                    </button>

                    <p className="text-xs text-pastel-rose/40 font-script">
                        (Think you know our love story? Prove it! 💕)
                    </p>
                </div>
            </div>
        </div>
    );
}
