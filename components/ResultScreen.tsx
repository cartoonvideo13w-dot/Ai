import React, { useEffect } from 'react';
import { CONFIG } from '../constants';
import { soundService } from '../services/soundService';
import Confetti from './Confetti';

interface ResultScreenProps {
    score: number;
    totalQuestions: number;
    onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ score, totalQuestions, onRestart }) => {
    
    useEffect(() => {
        if (score === totalQuestions) {
            soundService.playSuccess();
        }
    }, [score, totalQuestions]);

    const getMessage = () => {
        if (score === totalQuestions) return CONFIG.MESSAGES.PERFECT;
        if (score >= totalQuestions * 0.7) return CONFIG.MESSAGES.GOOD;
        if (score >= totalQuestions * 0.4) return CONFIG.MESSAGES.AVERAGE;
        return CONFIG.MESSAGES.POOR;
    };

    const handleRestart = () => {
        soundService.playClick();
        onRestart();
    };

    return (
        <section className="relative bg-gradient-to-br from-cinema-card to-cinema-dark border-4 border-cinema-gold shadow-[0_0_20px_rgba(255,215,0,0.2)] rounded-lg p-8 md:p-12 text-center max-w-2xl w-full mx-auto">
             {/* Film strip decoration */}
             <div className="absolute top-1 left-2 right-2 h-3 bg-repeat-x opacity-30" style={{backgroundImage: 'linear-gradient(to right, #000 50%, transparent 50%)', backgroundSize: '20px 100%'}}></div>
             <div className="absolute bottom-1 left-2 right-2 h-3 bg-repeat-x opacity-30" style={{backgroundImage: 'linear-gradient(to right, #000 50%, transparent 50%)', backgroundSize: '20px 100%'}}></div>

            {score === totalQuestions && <Confetti />}

            <h2 className="text-3xl md:text-4xl font-cinema text-cinema-gold mb-2">The End</h2>
            <div className="w-24 h-1 bg-cinema-gold/30 mx-auto mb-8 rounded-full"></div>
            
            <div className="mb-8">
                <p className="text-gray-400 text-sm uppercase tracking-widest font-sans">Your Score</p>
                <div className="text-6xl md:text-7xl font-filmy text-white my-4 drop-shadow-lg">
                    {score}<span className="text-3xl text-gray-500">/{totalQuestions}</span>
                </div>
            </div>

            <p className="text-xl text-cinema-gold-light mb-10 italic font-serif">
                "{getMessage()}"
            </p>

            <button 
                onClick={handleRestart}
                className="bg-transparent border-2 border-cinema-gold text-cinema-gold hover:bg-cinema-gold hover:text-cinema-dark font-bold py-3 px-8 rounded-full transition-all duration-300 uppercase tracking-wide focus:outline-none focus:ring-4 focus:ring-yellow-600/50"
            >
                Re-release (Play Again)
            </button>
        </section>
    );
};

export default ResultScreen;