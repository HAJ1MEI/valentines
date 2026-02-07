import { Heart, Sparkles } from 'lucide-react';
import FloatingHearts from '../components/FloatingHearts';
import SparkleBackground from '../components/SparkleBackground';
import AnimatedButton from '../components/AnimatedButton';

// Import sticker
import coupleHugSticker from '../stickers/1a5eb826-0a32-4cea-b601-84850feba089_removalai_preview.png';

interface Page1Props {
  onContinue: () => void;
}

export default function Page1({ onContinue }: Page1Props) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <FloatingHearts count={15} />
      <SparkleBackground count={25} />

      {/* Sticker decoration */}
      <img
        src={coupleHugSticker}
        alt="Cute couple"
        className="absolute bottom-4 right-4 w-32 h-32 md:w-48 md:h-48 object-contain opacity-90 animate-float pointer-events-none z-50"
        style={{ animationDuration: '4s' }}
      />

      <div className="text-center z-10 space-y-8">
        <div className="space-y-6">
          <div className="flex justify-center mb-8">
            <Heart
              className="w-20 h-20 text-pastel-rose animate-heart-beat fill-pastel-rose"
              style={{
                filter: 'drop-shadow(0 0 15px rgba(255,105,180,0.5))',
              }}
            />
          </div>

          <h1
            className="font-heading text-5xl md:text-7xl text-pastel-rose font-bold"
            style={{
              textShadow: '0 0 20px rgba(255,105,180,0.3)',
            }}
          >
            Hi Bebe <Sparkles className="inline w-12 h-12 md:w-16 md:h-16 animate-twinkle text-yellow-300" />
          </h1>

          <p className="text-lg md:text-xl text-pastel-rose/70 font-script">
            I'm so happy you're here... ✨
          </p>
        </div>

        <div className="pt-8">
          <AnimatedButton onClick={onContinue} variant="primary" size="lg">
            Continue 💕
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}
