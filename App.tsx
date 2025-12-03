import React, { useState } from 'react';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import LoadingOverlay from './components/LoadingOverlay';
import { GameState, GAME_STATES } from './types';
import { QUESTIONS } from './constants';

const App: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>(GAME_STATES.START);
    const [finalScore, setFinalScore] = useState(0);

    const startQuiz = async () => {
        setGameState(GAME_STATES.LOADING);
        // Simulate a "Reel loading" delay for cinematic effect
        await new Promise(resolve => setTimeout(resolve, 1500));
        setGameState(GAME_STATES.QUIZ);
    };

    const handleQuizComplete = (score: number) => {
        setFinalScore(score);
        setGameState(GAME_STATES.RESULT);
    };

    const restartGame = () => {
        setFinalScore(0);
        setGameState(GAME_STATES.START);
    };

    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-4">
            
            {/* Header - Always visible unless loading takes over completely or we want a cleaner look. 
                Let's keep it generally visible but maybe dimmer during quiz to focus. */}
            {gameState !== GAME_STATES.LOADING && (
                <header className="text-center mb-8 relative z-10 w-full max-w-2xl">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -z-10 spotlight-glow pointer-events-none"></div>
                    <h1 className="text-4xl md:text-6xl font-cinema text-cinema-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wider">
                        FILMY ANDAAZ
                    </h1>
                    <p className="text-yellow-100/60 mt-2 text-xs md:text-sm tracking-[0.3em] uppercase">Director's Cut</p>
                </header>
            )}

            {/* State Rendering */}
            {gameState === GAME_STATES.LOADING && <LoadingOverlay />}
            
            {gameState === GAME_STATES.START && (
                <StartScreen onStart={startQuiz} />
            )}

            {gameState === GAME_STATES.QUIZ && (
                <QuizScreen 
                    questions={QUESTIONS} 
                    onComplete={handleQuizComplete} 
                />
            )}

            {gameState === GAME_STATES.RESULT && (
                <ResultScreen 
                    score={finalScore} 
                    totalQuestions={QUESTIONS.length} 
                    onRestart={restartGame} 
                />
            )}

            {/* Footer Copyright */}
            <footer className="mt-12 text-center text-xs text-yellow-900/40 font-sans">
                &copy; {new Date().getFullYear()} Bollywood Trivia Ltd. All Rights Reserved.
            </footer>
        </main>
    );
};

export default App;