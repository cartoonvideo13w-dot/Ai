export interface Question {
    dialogue: string;
    answer: string;
    options: string[];
}

export type GameState = 'start' | 'loading' | 'quiz' | 'result';

export interface SoundServiceType {
    playSuccess: () => void;
    playError: () => void;
    playClick: () => void;
}

export const GAME_STATES = {
    START: 'start' as GameState,
    LOADING: 'loading' as GameState,
    QUIZ: 'quiz' as GameState,
    RESULT: 'result' as GameState
};