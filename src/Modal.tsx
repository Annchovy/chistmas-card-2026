import { useRef, useEffect } from "react";
import "./Modal.scss";

const BASE_PATH = "/christmas-card-2026/";


interface ModalProps {
    isOpen: boolean;
    hasCloseBtn?: boolean;
    fadeIn?: boolean; // slow fade-in (after solving the last group)
    onClose?: () => void;
}


const Modal = ({ isOpen, hasCloseBtn, fadeIn, onClose}: ModalProps) => {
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
        <dialog className={fadeIn ? 'modal fade-in' : 'modal'} ref={modalRef} onKeyDown={handleKeyDown}>
            <img src={`${BASE_PATH}images/VisGroup.png`} alt={'group photo'}/>
            {hasCloseBtn && (
                <button className="modal-close-btn" onClick={handleCloseModal}> Back to Solutions </button>
            )}
        </dialog>
    );
}

export default Modal;