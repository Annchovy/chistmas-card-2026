import { useRef, useEffect } from "react";
import "./Intro.scss";


interface IntroProps {
    isOpen: boolean;
    hasCloseBtn?: boolean;
    onClose?: () => void;
}


const Intro = ({ isOpen, hasCloseBtn, onClose}: IntroProps) => {
    const modalRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const modalElement = modalRef.current;
        if (!modalElement) return;
        if (isOpen) {
            modalElement.showModal();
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
                <div className="title">The UiB VisGroup wishes you a Merry Christmas and invites you to solve our festive puzzle!</div>
                <div className="title">Identify nine groups of four that are connected by a hidden theme:)</div>
            <br/>
            {hasCloseBtn && (
                <button className="button-start" onClick={handleCloseModal}> Start connecting! </button>
            )}
        </dialog>
    );
}

export default Intro;