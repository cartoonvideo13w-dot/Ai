import { Question } from './types';

export const QUESTIONS: Question[] = [
    { dialogue: "Kitne aadmi the?", answer: "Sholay", options: ["Sholay", "Deewar", "Lagaan", "Karan Arjun"] },
    { dialogue: "Bade bade deshon mein aisi choti choti baatein hoti rehti hai, Senorita.", answer: "DDLJ", options: ["Kuch Kuch Hota Hai", "DDLJ", "Mohabbatein", "Dil To Pagal Hai"] },
    { dialogue: "Mogambo khush hua.", answer: "Mr. India", options: ["Shahenshah", "Mr. India", "Nayak", "Tezaab"] },
    { dialogue: "Mere paas Maa hai.", answer: "Deewar", options: ["Trishul", "Sholay", "Deewar", "Zanjeer"] },
    { dialogue: "Pushpa, I hate tears.", answer: "Amar Prem", options: ["Aradhana", "Kati Patang", "Amar Prem", "Anand"] },
    { dialogue: "Main apni favorite hoon.", answer: "Jab We Met", options: ["Jab We Met", "Love Aaj Kal", "Cocktail", "Queen"] },
    { dialogue: "Picture abhi baaki hai mere dost.", answer: "Om Shanti Om", options: ["Ra.One", "Om Shanti Om", "Happy New Year", "Chennai Express"] },
    { dialogue: "Thappad se darr nahi lagta sahab, pyaar se lagta hai.", answer: "Dabangg", options: ["Singham", "Wanted", "Rowdy Rathore", "Dabangg"] },
    { dialogue: "Sara shehar mujhe Lion ke naam se jaanta hai.", answer: "Kalicharan", options: ["Kalicharan", "Don", "Vishwanath", "Heera Panna"] },
    { dialogue: "Don ko pakadna mushkil hi nahi, namumkin hai.", answer: "Don", options: ["Don", "Agneepath", "Dhoom", "Baazigar"] }
];

export const CONFIG = {
    NEXT_QUESTION_DELAY_MS: 1500,
    MESSAGES: {
        PERFECT: "Mogambo Khush Hua! Legend!",
        GOOD: "Bahut badiya! Great job.",
        AVERAGE: "Picture abhi baaki hai.",
        POOR: "Beta, tumse na ho payega."
    }
};