import { useState, useEffect } from 'react';
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Page3 from './pages/Page3';
import Page4 from './pages/Page4';
import Page4a from './pages/Page4a';
import Page4b from './pages/Page4b';
import Page4c from './pages/Page4c';
import PageQuiz from './pages/PageQuiz';
import Page5 from './pages/Page5';
import MusicToggle from './components/MusicToggle';

// Import local music
import backgroundMusic from './music/Ishq hai-clipped.mp3';

export type PageType = 1 | 2 | 3 | 4 | '4a' | '4b' | '4c' | 'quiz' | 5;

// Rejection page sequence
const rejectionSequence: PageType[] = [4, '4a', '4b', '4c'];

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(1);
  const [rejectionCount, setRejectionCount] = useState(0);
  const [musicEnabled, setMusicEnabled] = useState(false);

  useEffect(() => {
    const audio = document.getElementById('background-music') as HTMLAudioElement;
    if (audio) {
      if (musicEnabled) {
        audio.play().catch(() => {
          console.log('Audio autoplay blocked');
        });
      } else {
        audio.pause();
      }
    }
  }, [musicEnabled]);

  const handleYes = () => {
    setCurrentPage(5);
  };

  const handleNo = () => {
    const nextRejectionCount = rejectionCount + 1;
    setRejectionCount(nextRejectionCount);

    // Cycle through rejection pages
    if (nextRejectionCount < rejectionSequence.length) {
      setCurrentPage(rejectionSequence[nextRejectionCount]);
    } else {
      // After all rejections, go to Page4c (which has no No button)
      setCurrentPage('4c');
    }
  };

  const handleQuiz = () => {
    setCurrentPage('quiz');
  };

  const handleContinue = () => {
    setCurrentPage(2);
  };

  const handleWhatIsIt = () => {
    setCurrentPage(3);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return <Page1 onContinue={handleContinue} />;
      case 2:
        return <Page2 onContinue={handleWhatIsIt} />;
      case 3:
        return <Page3 onYes={handleYes} onNo={handleNo} />;
      case 4:
        return <Page4 rejectionCount={rejectionCount} onYes={handleYes} onNo={handleNo} />;
      case '4a':
        return <Page4a onYes={handleYes} onNo={handleNo} />;
      case '4b':
        return <Page4b onYes={handleYes} onNo={handleNo} />;
      case '4c':
        return <Page4c onYes={handleYes} onQuiz={handleQuiz} />;
      case 'quiz':
        return <PageQuiz onYes={handleYes} />;
      case 5:
        return <Page5 />;
      default:
        return <Page1 onContinue={handleContinue} />;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-pastel-cream via-pastel-pink-pale to-pastel-lavender-pale">
      <audio
        id="background-music"
        src={backgroundMusic}
        loop
        preload="auto"
      />
      <MusicToggle enabled={musicEnabled} onToggle={setMusicEnabled} />
      {renderPage()}
    </div>
  );
}

export default App;
