import { Sparkles } from 'lucide-react';
import FloatingHearts from '../components/FloatingHearts';
import SparkleBackground from '../components/SparkleBackground';
import ParticleBackground from '../components/ParticleBackground';
import AnimatedButton from '../components/AnimatedButton';

// Import stickers
import coupleHeartsSticker from '../stickers/8fe03cc6-ba9d-4398-a8c8-d29da71713d5_removalai_preview.png';

interface Page3Props {
  onYes: () => void;
  onNo: () => void;
}

export default function Page3({ onYes, onNo }: Page3Props) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <FloatingHearts count={25} />
      <SparkleBackground count={40} />
      <ParticleBackground heartCount={10} sparkleCount={15} />

      {/* Sticker decorations */}
      <img
        src={coupleHeartsSticker}
        alt="Cute couple"
        className="absolute bottom-4 left-4 w-32 h-32 md:w-44 md:h-44 object-contain opacity-90 animate-float pointer-events-none z-50"
        style={{ animationDuration: '5s' }}
      />

      <div className="text-center z-10 space-y-12 max-w-2xl">
        <div className="space-y-8">
          {/* Enhanced gift emoji with pulse and glow */}
          <div
            className="text-8xl md:text-9xl animate-float inline-block"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(255,105,180,0.6))',
              animation: 'float 3s ease-in-out infinite, pulse-glow 2s ease-in-out infinite',
            }}
          >
            💝
          </div>

          {/* Glowing question text */}
          <h1
            className="font-heading text-5xl md:text-7xl text-pastel-rose font-bold"
            style={{
              textShadow: '0 0 30px rgba(255,105,180,0.4), 0 0 60px rgba(255,105,180,0.2)',
            }}
          >
            Will you be my Valentine?
            <Sparkles className="inline-block w-10 h-10 md:w-14 md:h-14 ml-2 animate-twinkle text-yellow-300" />
          </h1>

          <p className="text-xl text-pastel-rose/60 font-script">
            Will you be my bebe forever?
            <br />
            I promise to make you smile every single day ✨
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
          <AnimatedButton onClick={onYes} variant="primary" size="xl">
            Yes! 💕
          </AnimatedButton>
          <AnimatedButton onClick={onNo} variant="secondary" size="lg">
            No
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}
