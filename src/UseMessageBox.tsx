import { useEffect, useRef, useState } from "react";
import { gameData } from "./gameData.ts";

const BASE_PATH_AUDIO = "/christmas-card-2026/audio";

// How long the exit animation runs (ms). Passed to CSS as --message-leave-duration.
export const MESSAGE_LEAVE_MS = 700;

export default function useMessageBox(): {
    isVisible: boolean;
    isLeaving: boolean;
    isCorrect: boolean;
    messageId: number;
    text: string;
    showMessage: (isCorrect: boolean, ms: number, author?: string) => void;
} {
    const [isVisible, setVisible] = useState(false);
    const [isLeaving, setLeaving] = useState(false);
    const [isCorrect, setCorrect] = useState(false);
    // increments per message so a new message restarts the entry animation
    const [messageId, setMessageId] = useState(0);
    const [text, setText] = useState("");
    const timers = useRef<number[]>([]);

    const clearTimers = () => {
        timers.current.forEach((t) => window.clearTimeout(t));
        timers.current = [];
    };
    useEffect(() => clearTimers, []);

    const messagesOneAway = gameData.messagesOneAway;
    const messagesCorrect = gameData.messagesCorrect;

    // ms = how long the message stays fully visible before the exit animation starts
    // author = whose group the guess was about; their message is used if there is one,
    //          otherwise a random message from the whole list
    const showMessage = (isCorrect: boolean, ms: number, author?: string): void => {
        const allMessages = isCorrect ? messagesCorrect : messagesOneAway;
        const authorMessages = allMessages.filter((m) => m.author === author);
        const messages = authorMessages.length > 0 ? authorMessages : allMessages;
        const audio_directory = isCorrect ? 'correct-solution' :'one-away';
        const index = Math.floor(Math.random() * messages.length);
        const messageText = messages[index].text;
        const messageAudio = messages[index].audio;
        const audio = new Audio(`${BASE_PATH_AUDIO}/${audio_directory}/${messageAudio}`);
        audio.play().catch((err) => {
            console.error("Audio playback failed:", err);
        });

        clearTimers();
        setVisible(true);
        setLeaving(false);
        setCorrect(isCorrect);
        setText(messageText);
        setMessageId((id) => id + 1);
        timers.current.push(
            window.setTimeout(() => setLeaving(true), ms),
            window.setTimeout(() => {
                setVisible(false);
                setLeaving(false);
            }, ms + MESSAGE_LEAVE_MS),
        );
    };

    return {
        isVisible,
        isLeaving,
        isCorrect,
        messageId,
        text,
        showMessage
    };
}
