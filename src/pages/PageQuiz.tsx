import { useState } from 'react';
import FloatingHearts from '../components/FloatingHearts';
import SparkleBackground from '../components/SparkleBackground';

interface PageQuizProps {
    onYes: () => void;
}

interface QuizQuestion {
    question: string;
    emoji: string;
    options: { text: string; correct: boolean }[];
}

const quizQuestions: QuizQuestion[] = [
    {
        question: "When was our first kiss?",
        emoji: "💋",
        options: [
            { text: "16th Jan", correct: true },
            { text: "16th Feb", correct: false },
            { text: "21st Jan", correct: false },
            { text: "21st Feb", correct: false },
        ],
    },
    {
        question: "When is our anniversary?",
        emoji: "💝",
        options: [
            { text: "1st April", correct: false },
            { text: "1st March", correct: false },
            { text: "5th April", correct: true },
            { text: "Sorry, forgot 🙈", correct: false },
        ],
    },
];

export default function PageQuiz({ onYes }: PageQuizProps) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [wrongAnswer, setWrongAnswer] = useState(false);
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
    const [showFinalQuestion, setShowFinalQuestion] = useState(false);

    const handleAnswer = (correct: boolean) => {
        if (correct) {
            setWrongAnswer(false);
            if (currentQuestion < quizQuestions.length - 1) {
                setCurrentQuestion(currentQuestion + 1);
            } else {
                // Show final "Do you love me?" question
                setShowFinalQuestion(true);
            }
        } else {
            setWrongAnswer(true);
            setTimeout(() => setWrongAnswer(false), 1500);
        }
    };

    const handleNoHover = () => {
        // Make the No button run away!
        const randomX = (Math.random() - 0.5) * 300;
        const randomY = (Math.random() - 0.5) * 300;
        setNoButtonPos({ x: randomX, y: randomY });
    };

    if (showFinalQuestion) {
        return (
            <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 bg-gradient-to-br from-pastel-pink-pale via-pastel-lavender-pale to-pastel-peach-pale">
                <FloatingHearts count={20} />
                <SparkleBackground count={35} />

                <div className="text-center z-10 space-y-10 max-w-xl">
                    <div className="space-y-6">
                        <div className="text-7xl md:text-8xl animate-heart-beat">💖</div>

                        <h1 className="font-heading text-4xl md:text-6xl text-pastel-rose font-bold"
                            style={{ textShadow: '0 0 30px rgba(255,105,180,0.4)' }}>
                            Do you love me?
                        </h1>

                        <p className="text-lg text-pastel-rose/60 font-script">
                            Last question... be honest 🥺
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center pt-6 relative min-h-[120px]">
                        <button
                            onClick={onYes}
                            className="px-12 py-5 text-xl font-semibold rounded-full 
                bg-gradient-to-r from-pastel-rose to-pastel-pink-light text-white 
                shadow-lg hover:shadow-2xl hover:scale-110 active:scale-95 
                transition-all duration-300 cursor-pointer"
                        >
                            Yes! I love you! 💕
                        </button>

                        <button
                            onMouseEnter={handleNoHover}
                            onTouchStart={handleNoHover}
                            className="px-8 py-3 text-base font-semibold rounded-full 
                bg-gradient-to-r from-pastel-lavender-light to-pastel-peach-light 
                text-pastel-rose shadow-md transition-all duration-150 cursor-pointer"
                            style={{
                                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                                position: noButtonPos.x !== 0 || noButtonPos.y !== 0 ? 'absolute' : 'relative',
                            }}
                        >
                            No 😅
                        </button>
                    </div>

                    <p className="text-sm text-pastel-rose/40 font-script animate-pulse">
                        (The "No" button seems to be running away... 👀)
                    </p>
                </div>
            </div>
        );
    }

    const question = quizQuestions[currentQuestion];

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 bg-gradient-to-br from-pastel-lavender-pale via-pastel-cream to-pastel-pink-pale">
            <FloatingHearts count={18} />
            <SparkleBackground count={30} />

            <div className="text-center z-10 space-y-8 max-w-xl w-full">
                {/* Quiz Header */}
                <div className="space-y-4">
                    <div className="flex items-center justify-center gap-2 text-pastel-rose/60">
                        <span className="text-sm font-script">Pass the quiz to say No</span>
                        <span className="text-lg">📝</span>
                    </div>

                    <div className="flex justify-center gap-2">
                        {quizQuestions.map((_, i) => (
                            <div
                                key={i}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${i === currentQuestion
                                        ? 'bg-pastel-rose scale-125'
                                        : i < currentQuestion
                                            ? 'bg-pastel-pink'
                                            : 'bg-pastel-lavender-light'
                                    }`}
                            />
                        ))}
                        <div className="w-3 h-3 rounded-full bg-pastel-lavender-light" /> {/* Final question dot */}
                    </div>
                </div>

                {/* Question Card */}
                <div
                    className={`bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-pastel-pink/30 transition-all duration-300 ${wrongAnswer ? 'animate-bounce border-red-300 bg-red-50/50' : ''
                        }`}
                >
                    <div className="text-5xl mb-6 animate-float">{question.emoji}</div>

                    <h2 className="font-heading text-3xl md:text-4xl text-pastel-rose font-bold mb-8"
                        style={{ textShadow: '0 0 20px rgba(255,105,180,0.3)' }}>
                        {question.question}
                    </h2>

                    {wrongAnswer && (
                        <p className="text-red-400 font-script text-lg mb-4 animate-fadeIn">
                            Oops! Wrong answer... try again! 😅
                        </p>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        {question.options.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleAnswer(option.correct)}
                                className="px-6 py-4 text-base font-semibold rounded-2xl 
                  bg-gradient-to-r from-pastel-cream to-pastel-pink-pale
                  text-pastel-rose shadow-md hover:shadow-xl hover:scale-105 
                  active:scale-95 transition-all duration-300 cursor-pointer
                  border border-pastel-pink/20 hover:border-pastel-rose/40"
                            >
                                {option.text}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Hint */}
                <p className="text-sm text-pastel-rose/50 font-script">
                    Hint: You should definitely remember these dates 💕
                </p>
            </div>
        </div>
    );
}
