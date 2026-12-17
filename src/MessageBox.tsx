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
    return (
        <div
            key={messageId}
            className={classNames("message", isCorrect ? "correct" : "one-away", { leaving: isLeaving })}
            style={{ "--message-leave-duration": `${MESSAGE_LEAVE_MS}ms` } as CSSProperties}
        >
            <p>{text}</p>
        </div>
    );
}
