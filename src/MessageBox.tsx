import classNames from "classnames";
import { Fragment } from "react";
import type { CSSProperties } from "react";
import "./MessageBox.scss";
import { MESSAGE_LEAVE_MS } from "./UseMessageBox.tsx";
import type { Character } from "./characters.ts";

interface MessageBoxProps {
    isVisible: boolean;
    isLeaving: boolean;
    isCorrect: boolean;
    character: Character | null;
    messageId: number;
    text: string;
}

// Characters covered by the bundled Mountains of Christmas font (its "latin" unicode-range)
const FESTIVE_FONT_CHARS = /^[\u0000-\u00FF\u2000-\u206F\u20AC\u2122]*$/;

export default function MessageBox({isVisible, isLeaving, isCorrect, character, messageId, text}: MessageBoxProps) {
    if (!isVisible) {
        return <></>;
    }
    // "Original [Translation]" -> original on the first line, translation on the next
    const match = text.match(/^(.*?)\s*(\[.*\])$/);
    const original = match ? match[1] : text;
    const translation = match ? match[2] : null;
    // The heading font only has basic Latin (+ Latin-1, punctuation): each line uses it only when
    // it can draw the whole line, so e.g. Cyrillic stays in the text font instead of mixing two fonts.
    const festive = (part: string) => ({ festive: FESTIVE_FONT_CHARS.test(part) });
    return (
        <Fragment key={messageId}>
        {/* dims the page behind the message; a plain overlay is much cheaper to animate than a huge shadow */}
        <div className={classNames("message-scrim", { leaving: isLeaving })}
             style={{ "--message-leave-duration": `${MESSAGE_LEAVE_MS}ms` } as CSSProperties}/>
        <div
            className={classNames("message", isCorrect ? "correct" : "one-away", { leaving: isLeaving })}
            style={{ "--message-leave-duration": `${MESSAGE_LEAVE_MS}ms` } as CSSProperties}
        >
            {character && (
                // decorative: peeks over the top-right corner and moves with the box
                <img className="message-character" src={character.src} alt="" aria-hidden="true"/>
            )}
            <p>
                <span className={classNames("original", festive(original))}>{original}</span>
                {translation && (
                    <>
                        <br />
                        <span className={classNames("translation", festive(translation))}>{translation}</span>
                    </>
                )}
            </p>
        </div>
        </Fragment>
    );
}
