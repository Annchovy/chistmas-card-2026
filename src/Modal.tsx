import { useRef, useEffect } from "react";
import "./Modal.scss";

const BASE_PATH = "/christmas-card-2026/";


interface ModalProps {
    isOpen: boolean;
    hasCloseBtn?: boolean;
    onClose?: () => void;
}


const Modal = ({ isOpen, hasCloseBtn, onClose}: ModalProps) => {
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
        <dialog className={'modal'} ref={modalRef} onKeyDown={handleKeyDown}>
            <img src={`${BASE_PATH}images/VisGroup.png`} alt={'group photo'}/>
            {hasCloseBtn && (
                <button className="modal-close-btn" onClick={handleCloseModal}> Return to the solutions </button>
            )}
        </dialog>
    );
}

export default Modal;