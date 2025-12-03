import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { CONFIG } from '../constants';
import { soundService } from '../services/soundService';

interface QuizScreenProps {
    questions: Question[];
    onComplete: (score: number) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isAnswering, setIsAnswering] = useState(false); // Prevents double clicking
    const [shake, setShake] = useState(false);
    const [feedback, setFeedback] = useState<{msg: string, color: string} | null>(null);

    const currentQuestion = questions[currentIndex];

    // Reset interaction state on new question
    useEffect(() => {
        setSelectedOption(null);
        setIsAnswering(false);
        setFeedback(null);
        setShake(false);
    }, [currentIndex]);

    const handleAnswer = (option: string) => {
        if (isAnswering) return;
        setIsAnswering(true);
        setSelectedOption(option);

        const isCorrect = option === currentQuestion.answer;

        if (isCorrect) {
            soundService.playSuccess();
            setScore(prev => prev + 1);
            setFeedback({ msg: "Waah! Kya baat hai! ★", color: "text-green-400" });
        } else {
            soundService.playError();
            setShake(true);
            setFeedback({ msg: "Khamosh! Galat jawab.", color: "text-red-500" });
        }

        // Delay before next question
        setTimeout(() => {
            if (currentIndex < questions.length - 1) {
                setCurrentIndex(prev => prev + 1);
            } else {
                onComplete(score + (isCorrect ? 1 : 0));
            }
        }, CONFIG.NEXT_QUESTION_DELAY_MS);
    };

    const getButtonClass = (option: string) => {
        const baseClass = "btn-option relative overflow-hidden bg-[#2a1a1a] border border-[#5c4010] text-[#e0e0e0] py-4 px-6 rounded-md font-semibold text-lg shadow-sm w-full transition-all duration-200 ";
        
        if (!selectedOption) {
            return baseClass + "hover:bg-[#3d1010] hover:border-cinema-gold-light hover:shadow-md hover:-translate-y-0.5 active:scale-95";
        }

        if (option === currentQuestion.answer) {
             // Always show correct answer if selection made
            return baseClass + "bg-green-900/80 border-green-400 text-white scale-105 shadow-[0_0_15px_rgba(74,222,128,0.4)]";
        }

        if (option === selectedOption && option !== currentQuestion.answer) {
            return baseClass + "bg-red-900/80 border-red-500 text-white opacity-90";
        }

        return baseClass + "opacity-50 cursor-not-allowed";
    };

    return (
        <section className="bg-gradient-to-br from-cinema-card to-cinema-dark border-4 border-cinema-gold shadow-[0_0_20px_rgba(255,215,0,0.15)] rounded-lg p-6 md:p-10 min-h-[500px] flex flex-col justify-between max-w-2xl w-full mx-auto relative overflow-hidden">
             {/* Film strip decoration */}
             <div className="absolute top-1 left-2 right-2 h-3 bg-repeat-x opacity-30 pointer-events-none" style={{backgroundImage: 'linear-gradient(to right, #000 50%, transparent 50%)', backgroundSize: '20px 100%'}}></div>
             <div className="absolute bottom-1 left-2 right-2 h-3 bg-repeat-x opacity-30 pointer-events-none" style={{backgroundImage: 'linear-gradient(to right, #000 50%, transparent 50%)', backgroundSize: '20px 100%'}}></div>

            {/* Header: Progress & Score */}
            <div className="flex justify-between items-center text-[#8b6f20] text-sm md:text-base font-semibold mb-6 font-cinema tracking-widest">
                <span>SCENE {currentIndex + 1}/{questions.length}</span>
                <span>HIT: {score}</span>
            </div>

            {/* Question Area */}
            <div className="flex-grow flex flex-col justify-center items-center mb-8 relative">
                <div className="text-6xl text-cinema-gold opacity-20 absolute -top-4 left-0 select-none font-serif">"</div>
                
                <h3 className={`text-2xl md:text-3xl text-center font-filmy text-[#f3e5ab] leading-snug px-6 relative z-10 transition-transform ${shake ? 'animate-shake' : ''}`}>
                    {currentQuestion.dialogue}
                </h3>
                
                <div className="text-6xl text-cinema-gold opacity-20 absolute -bottom-8 right-0 select-none font-serif">"</div>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {currentQuestion.options.map((option, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleAnswer(option)}
                        disabled={!!selectedOption}
                        className={getButtonClass(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>

            {/* Feedback Area */}
            <div 
                className={`h-8 text-center font-bold text-lg transition-opacity duration-300 ${feedback ? 'opacity-100' : 'opacity-0'} ${feedback?.color}`}
            >
                {feedback?.msg}
            </div>
        </section>
    );
};

export default QuizScreen;