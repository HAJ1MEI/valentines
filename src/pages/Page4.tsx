import { useState, useEffect } from 'react';
import FloatingHearts from '../components/FloatingHearts';
import AnimatedButton from '../components/AnimatedButton';

interface Page4Props {
  rejectionCount: number;
  onYes: () => void;
  onNo: () => void;
}

const rejectionMessages = [
  {
    emoji: '😅',
    message: "Oops! I think your finger slipped",
  },
  {
    emoji: '🐠💭',
    message: "Are you sure? Even my pet goldfish thinks we're perfect together",
  },
  {
    emoji: '😏',
    message: "Plot twist: The 'No' button was actually broken this whole time",
  },
];

export default function Page4({ rejectionCount, onYes, onNo }: Page4Props) {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  const currentRejection = rejectionMessages[Math.min(rejectionCount - 1, 2)];
  const noButtonScale = Math.max(0.4, 1 - rejectionCount * 0.15);
  const shouldShowNo = rejectionCount < 3;

  const handleNoHover = () => {
    if (rejectionCount >= 2 && shouldShowNo) {
      setIsMoving(true);
      const randomX = (Math.random() - 0.5) * 200;
      const randomY = (Math.random() - 0.5) * 200;
      setNoButtonPos({ x: randomX, y: randomY });
    }
  };

  const handleNoHoverEnd = () => {
    setIsMoving(false);
    setNoButtonPos({ x: 0, y: 0 });
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <FloatingHearts count={12} />

      <div className="text-center z-10 space-y-12 max-w-2xl">
        <div className="space-y-6">
          <div className="text-6xl md:text-7xl mb-8 animate-bounce-gentle">
            {currentRejection.emoji}
          </div>

          <h1 className="font-script text-3xl md:text-5xl text-pastel-rose font-bold">
            {currentRejection.message}
          </h1>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-center pt-8 relative">
          <AnimatedButton onClick={onYes} variant="primary" size="xl">
            Yes! 💕
          </AnimatedButton>
          {shouldShowNo && (
            <div
              style={{
                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                transition: isMoving ? 'none' : 'transform 0.3s ease-out',
              }}
            >
              <AnimatedButton
                onClick={onNo}
                variant="secondary"
                size="lg"
                style={{
                  transform: `scale(${noButtonScale})`,
                  transition: 'transform 0.3s ease-out',
                }}
                onMouseEnter={handleNoHover}
                onMouseLeave={handleNoHoverEnd}
                onTouchStart={handleNoHover}
              >
                No
              </AnimatedButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
