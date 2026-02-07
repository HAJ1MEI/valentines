import { useEffect, useState } from 'react';
import FloatingHearts from '../components/FloatingHearts';
import SparkleBackground from '../components/SparkleBackground';
import ConfettiHearts from '../components/ConfettiHearts';

// Import all stickers for rotation
import coupleKissSticker from '../stickers/08374782-37da-4574-88b4-6480c0a67e1f_removalai_preview.png';
import coupleCuddleSticker from '../stickers/e0b3ccf7-e38f-4b26-8ec1-1880381c4741_removalai_preview.png';
import coupleHugSticker from '../stickers/1a5eb826-0a32-4cea-b601-84850feba089_removalai_preview.png';
import coupleThinkingSticker from '../stickers/3348a2cc-c630-4e90-bc96-8708c0cc295a_removalai_preview.png';
import coupleHeartsSticker from '../stickers/8fe03cc6-ba9d-4398-a8c8-d29da71713d5_removalai_preview.png';
import coupleKissOnCheekSticker from '../stickers/9c2a02a1-ef04-47fa-98c9-8eb6bd7f1de7_removalai_preview.png';

// Import background video
import bgVideo from '../videos/bg0video.mp4';

// Array of all stickers for rotation
const allStickers = [
  coupleKissSticker,
  coupleCuddleSticker,
  coupleHugSticker,
  coupleThinkingSticker,
  coupleHeartsSticker,
  coupleKissOnCheekSticker,
];

// Pet names for typing animation
const petNames = ['Bebe', 'Samii', 'Jannu', 'Sweetie', 'Cutie', 'Batata'];

export default function Page5() {
  const [stage, setStage] = useState(0);
  const [currentStickerIndex, setCurrentStickerIndex] = useState(0);
  const [currentPetNameIndex, setCurrentPetNameIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 400),   // Title
      setTimeout(() => setStage(2), 1500),  // Subtitle
      setTimeout(() => setStage(3), 2800),  // Main sticker + love message
      setTimeout(() => setStage(4), 4200),  // Forever message
    ];

    return () => timers.forEach(timer => clearTimeout(timer));
  }, []);

  // Rotate stickers every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStickerIndex((prev) => (prev + 1) % allStickers.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Typing effect for pet names
  useEffect(() => {
    const currentName = petNames[currentPetNameIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (isTyping) {
      // Typing
      if (displayedText.length < currentName.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentName.slice(0, displayedText.length + 1));
        }, 100);
      } else {
        // Finished typing, wait then start erasing
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      // Erasing
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 60);
      } else {
        // Finished erasing, move to next name
        setCurrentPetNameIndex((prev) => (prev + 1) % petNames.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isTyping, currentPetNameIndex]);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover pointer-events-none"
        style={{
          filter: 'blur(8px)',
          opacity: 0.7,
          zIndex: 0,
        }}
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Overlay to ensure content visibility */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(255,248,240,0.7), rgba(255,228,225,0.7))',
          zIndex: 1,
        }}
      />

      {/* Floating hearts background animation */}
      <div className="z-[2]">
        <FloatingHearts count={25} />
        <SparkleBackground count={25} />
      </div>

      {/* Confetti burst on load - reduced amount */}
      <ConfettiHearts count={60} />

      {/* Soft radial glow */}
      <div
        className="fixed inset-0 pointer-events-none z-[3]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,182,217,0.25) 0%, transparent 60%)',
        }}
      />

      <div className="text-center z-10 max-w-2xl px-4">
        {/* Stage 1: Title */}
        {stage >= 1 && (
          <div
            className="animate-fadeIn mb-6"
            style={{ animationDuration: '0.8s' }}
          >
            <h1
              className="font-heading text-5xl md:text-7xl text-pastel-rose font-bold"
              style={{
                textShadow: '0 0 30px rgba(255,105,180,0.4)',
              }}
            >
              I KNEW IT! 💕
            </h1>
          </div>
        )}

        {/* Stage 2: Sweet message */}
        {stage >= 2 && (
          <div
            className="animate-fadeIn mb-8"
            style={{ animationDuration: '0.8s' }}
          >
            <p className="text-xl md:text-2xl text-pastel-rose/80 font-script">
              You just made me the happiest person alive
            </p>
          </div>
        )}

        {/* Stage 3: Central sticker with love message */}
        {stage >= 3 && (
          <div
            className="animate-fadeIn flex flex-col items-center gap-6 mb-8"
            style={{ animationDuration: '1s' }}
          >
            {/* Polaroid-style sticker frame */}
            <div
              className="bg-white p-3 pb-12 rounded-lg shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500"
              style={{
                boxShadow: '0 25px 50px -12px rgba(255,105,180,0.35)',
              }}
            >
              <img
                src={allStickers[currentStickerIndex]}
                alt="Us"
                className="w-48 h-48 md:w-64 md:h-64 object-contain transition-opacity duration-500"
              />
              <p className="absolute bottom-3 left-0 right-0 text-center font-script text-pastel-rose text-lg">
                Us 💕
              </p>
            </div>

            <h2
              className="font-heading text-4xl md:text-6xl text-pastel-rose font-bold animate-heart-beat"
              style={{
                textShadow: '0 0 40px rgba(255,105,180,0.5)',
              }}
            >
              I Love You, {displayedText}
              <span className="animate-pulse">|</span> 🥰
            </h2>
          </div>
        )}

        {/* Stage 4: Forever message with second sticker */}
        {stage >= 4 && (
          <div
            className="animate-fadeIn space-y-6"
            style={{ animationDuration: '1s' }}
          >
            <div className="flex items-center justify-center gap-4">
              <span className="text-2xl">💍</span>
              <p className="text-xl md:text-2xl text-pastel-rose/70 font-script">
                Forever & Always
              </p>
              <span className="text-2xl">💍</span>
            </div>

            {/* Small cuddle sticker at bottom */}
            <div className="flex justify-center pt-4">
              <img
                src={coupleCuddleSticker}
                alt="Together forever"
                className="w-24 h-24 md:w-32 md:h-32 object-contain opacity-80 animate-float"
                style={{ animationDuration: '5s' }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
