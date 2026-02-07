import FloatingHearts from '../components/FloatingHearts';
import SparkleBackground from '../components/SparkleBackground';
import AnimatedButton from '../components/AnimatedButton';

interface Page4aProps {
    onYes: () => void;
    onNo: () => void;
}

export default function Page4a({ onYes, onNo }: Page4aProps) {
    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 bg-gradient-to-br from-pastel-peach-pale via-pastel-pink-pale to-pastel-cream">
            <FloatingHearts count={15} />
            <SparkleBackground count={20} />

            <div className="text-center z-10 space-y-10 max-w-2xl">
                <div className="space-y-6">
                    <div className="flex justify-center gap-4 text-5xl md:text-6xl mb-6">
                        <span className="animate-bounce" style={{ animationDelay: '0s' }}>😅</span>
                        <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>🙈</span>
                        <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>😂</span>
                    </div>

                    <h1 className="font-heading text-4xl md:text-6xl text-pastel-rose font-bold">
                        Wrong Answer! 🚫
                    </h1>

                    <p className="text-xl md:text-2xl text-pastel-rose/70 font-script">
                        Chup chap han bolde :(
                    </p>

                    <p className="text-lg text-pastel-rose/60 font-script">
                        Let's try that again... 💕
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-6 justify-center pt-6">
                    <AnimatedButton onClick={onYes} variant="primary" size="xl">
                        Yes! (The correct answer) 💝
                    </AnimatedButton>
                    <AnimatedButton onClick={onNo} variant="secondary" size="md">
                        Still no... 😢
                    </AnimatedButton>
                </div>
            </div>
        </div>
    );
}
