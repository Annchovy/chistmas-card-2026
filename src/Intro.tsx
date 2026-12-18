import { useRef, useEffect, useState } from "react";
import shuffle from "lodash.shuffle";
import "./Intro.scss";
import { HAPPY_CHARACTERS, SAD_CHARACTERS } from "./characters.ts";


interface IntroProps {
    isOpen: boolean;
    hasCloseBtn?: boolean;
    onClose?: () => void;
}


const Intro = ({ isOpen, hasCloseBtn, onClose}: IntroProps) => {
    const modalRef = useRef<HTMLDialogElement>(null);
    // one happy and one moody character, picked at random once, peek in from the left and right
    // edges (which one goes on which side is random too)
    const [peekers] = useState(() => shuffle([shuffle(HAPPY_CHARACTERS)[0], shuffle(SAD_CHARACTERS)[0]]));

    useEffect(() => {
        const modalElement = modalRef.current;
        if (!modalElement) return;
        if (isOpen) {
            modalElement.showModal();
            // start on the button, not on the first focusable element (the spoiler would reveal itself)
            modalElement.querySelector<HTMLButtonElement>(".button-start")?.focus();
        } else {
            modalElement.close();
        }
    }, [isOpen]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
        if (event.key === "Escape") {
            handleCloseModal();
        }
    };

    const handleCloseModal = () => {
        if (onClose) { onClose(); }
    };

    return (
        <dialog className="intro" ref={modalRef} onKeyDown={handleKeyDown}>
                {/* decorative: they slide in from behind the frame and sway a little */}
                <img className="intro-peek left" src={peekers[0].src} alt="" aria-hidden="true"/>
                <img className="intro-peek right" src={peekers[1].src} alt="" aria-hidden="true"/>
                <div className="title">The UiB VisGroup wishes you happy holidays and invites you to solve our festive puzzle!</div>
                <div className="title">Identify nine groups of four that are connected by a hidden theme.</div>
                <div className="title">
                    Hint:{" "}
                    {/* spoiler: blurred until hovered (or tapped/focused on touch and keyboard) */}
                    <span className="spoiler" tabIndex={0}>there are currently nine members in the VisGroup.</span>
                </div>
            <br/>
            {hasCloseBtn && (
                <button className="button-start" onClick={handleCloseModal}> Start Connecting! </button>
            )}
        </dialog>
    );
}

export default Intro;