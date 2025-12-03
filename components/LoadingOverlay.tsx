import React from 'react';

const LoadingOverlay: React.FC = () => {
    return (
        <div className="fixed inset-0 bg-cinema-dark z-50 flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-cinema-gold border-t-transparent rounded-full reel-spinner mb-4"></div>
            <p className="text-cinema-gold font-filmy tracking-widest text-xl">ROLLING REEL...</p>
        </div>
    );
};

export default LoadingOverlay;