import FloatingHearts from '../components/FloatingHearts';
import SparkleBackground from '../components/SparkleBackground';
import AnimatedButton from '../components/AnimatedButton';
import AnimatedDots from '../components/AnimatedDots';

// Import sticker
import coupleThinkingSticker from '../stickers/3348a2cc-c630-4e90-bc96-8708c0cc295a_removalai_preview.png';

interface Page2Props {
  onContinue: () => void;
}

export default function Page2({ onContinue }: Page2Props) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <FloatingHearts count={12} />
      <SparkleBackground count={20} />

      {/* Sticker decorations */}
      <img
        src={coupleThinkingSticker}
        alt="Cute couple"
        className="absolute bottom-4 left-4 w-28 h-28 md:w-40 md:h-40 object-contain opacity-90 animate-bounce-gentle pointer-events-none z-50"
        style={{ animationDuration: '3s' }}
      />

      <div className="text-center z-10 space-y-12 max-w-2xl">
        <div className="space-y-6">
          <div
            className="text-6xl md:text-7xl mb-8"
            style={{
              filter: 'drop-shadow(0 0 10px rgba(255,182,217,0.5))',
            }}
          >
            <span className="animate-bounce-gentle inline-block">😳</span>
          </div>

          <h1
            className="font-script text-4xl md:text-5xl text-pastel-rose font-bold"
            style={{
              textShadow: '0 0 15px rgba(255,105,180,0.25)',
            }}
          >
            I've been thinking about something special...
          </h1>

          <div className="flex justify-center">
            <AnimatedDots />
          </div>
        </div>

        <div className="pt-8">
          <AnimatedButton onClick={onContinue} variant="primary" size="lg">
            What is it? 🤔
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}
