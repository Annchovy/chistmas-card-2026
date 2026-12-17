import classNames from "classnames";
import type { CSSProperties } from "react";
import "./MessageBox.scss";
import { MESSAGE_LEAVE_MS } from "./UseMessageBox.tsx";

interface MessageBoxProps {
    isVisible: boolean;
    isLeaving: boolean;
    isCorrect: boolean;
    messageId: number;
    text: string;
}

export default function MessageBox({isVisible, isLeaving, isCorrect, messageId, text}: MessageBoxProps) {
    if (!isVisible) {
        return <></>;
    }
    // "Original [Translation]" -> original on the first line, translation on the next
    const match = text.match(/^(.*?)\s*(\[.*\])$/);
    const original = match ? match[1] : text;
    const translation = match ? match[2] : null;
    return (
        <div
            key={messageId}
            className={classNames("message", isCorrect ? "correct" : "one-away", { leaving: isLeaving })}
            style={{ "--message-leave-duration": `${MESSAGE_LEAVE_MS}ms` } as CSSProperties}
        >
            <p>
                {original}
                {translation && (
                    <>
                        <br />
                        <span className="translation">{translation}</span>
                    </>
                )}
            </p>
        </div>
    );
}
