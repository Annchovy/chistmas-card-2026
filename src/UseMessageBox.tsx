import { useState } from "react";
import { gameData } from "./gameData.ts";

const BASE_PATH_AUDIO = "/christmas-card-2026/audio";

export default function useMessageBox(): {
    isVisible: boolean;
    text: string;
    showMessage: (isCorrect: boolean, ms: number) => void;
} {
    const [isVisible, setVisible] = useState(false);
    const [text, setText] = useState("");

    const messagesOneAway = gameData.messagesOneAway;
    const messagesCorrect = gameData.messagesCorrect;

    const showMessage = (isCorrect: boolean, ms: number): void => {
        const messages = isCorrect ? messagesCorrect : messagesOneAway;
        const audio_directory = isCorrect ? 'correct-solution' :'one-away';
        const index = Math.floor(Math.random() * messages.length);
        const messageText = messages[index].text;
        const messageAudio = messages[index].audio;
        const audio = new Audio(`${BASE_PATH_AUDIO}/${audio_directory}/${messageAudio}`);
        audio.play().catch((err) => {
            console.error("Audio playback failed:", err);
        });
        setVisible(true);
        setText(messageText);
        setTimeout(() => {
            setVisible(false);
        }, ms);
    };

    return {
        isVisible,
        text,
        showMessage
    };
}