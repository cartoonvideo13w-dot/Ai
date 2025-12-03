import React from 'react';
import { soundService } from '../services/soundService';

interface StartScreenProps {
    onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
    const handleStart = () => {
        soundService.playClick();
        onStart();
    };

    return (
        <section className="relative bg-gradient-to-br from-cinema-card to-cinema-dark border-4 border-cinema-gold shadow-[0_0_20px_rgba(255,215,0,0.2)] rounded-lg p-8 md:p-12 text-center max-w-2xl w-full mx-auto overflow-hidden">
            {/* Film strip decoration top/bottom */}
            <div className="absolute top-1 left-2 right-2 h-3 bg-repeat-x opacity-30" style={{backgroundImage: 'linear-gradient(to right, #000 50%, transparent 50%)', backgroundSize: '20px 100%'}}></div>
            <div className="absolute bottom-1 left-2 right-2 h-3 bg-repeat-x opacity-30" style={{backgroundImage: 'linear-gradient(to right, #000 50%, transparent 50%)', backgroundSize: '20px 100%'}}></div>

            <div className="mb-8 transform transition hover:scale-110 duration-300 inline-block">
                <span className="text-6xl" role="img" aria-label="Clapperboard">🎬</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-filmy text-cinema-gold-light mb-4">
                Picture Abhi Baaki Hai!
            </h2>
            
            <p className="text-gray-300 mb-8 leading-relaxed font-sans">
                Match the iconic dialogues to their movies.<br />
                <span className="text-sm text-yellow-500/80 mt-2 block">Turn up your volume for audio cues! 🔊</span>
            </p>

            <button 
                onClick={handleStart}
                className="bg-cinema-gold hover:bg-yellow-600 text-cinema-dark font-bold py-3 px-10 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95 uppercase tracking-wide focus:outline-none focus:ring-4 focus:ring-yellow-600/50"
            >
                Start Show
            </button>
        </section>
    );
};

export default StartScreen;