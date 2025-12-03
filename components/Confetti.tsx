import React, { useEffect, useState } from 'react';

const COLORS = ['#bf9b30', '#e5c15d', '#ffffff', '#ff0000', '#4ade80'];

const Confetti: React.FC = () => {
    const [pieces, setPieces] = useState<Array<{id: number, left: number, color: string, duration: number}>>([]);

    useEffect(() => {
        const newPieces = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            duration: Math.random() * 2 + 2 // 2 to 4 seconds
        }));
        setPieces(newPieces);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
            {pieces.map((p) => (
                <div
                    key={p.id}
                    className="confetti-piece w-2 h-2 rounded-sm"
                    style={{
                        left: `${p.left}%`,
                        backgroundColor: p.color,
                        animationDuration: `${p.duration}s`,
                        top: '-10px'
                    }}
                />
            ))}
        </div>
    );
};

export default Confetti;