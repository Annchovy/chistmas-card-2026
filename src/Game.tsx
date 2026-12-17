import { useState } from "react";
import Board from "./Board.tsx";
import Modal from "./Modal.tsx";
import Intro from "./Intro.tsx";
import MessageBox from "./MessageBox.tsx";
import useMessageBox from "./UseMessageBox.tsx";
import shuffle from "lodash.shuffle";
import type { GameData } from "./gameData.ts";

export type ImageGroup = {
    author: string;
    description: string;
    final_photo: string;
    className?: string;
    images: string[];
};

export type MessageGroup = {
    text: string;
    audio: string;
    author: string; // matches ImageGroup.author; picks the message for that person's group
};

const initialSelected: string[] = [];
const numberGroups = 9;

const Game = ({ gameData }: { gameData: GameData }) => {
    const [remainingImages, setRemainingImages] = useState(shuffle(gameData.images));
    const [shakenImages, setShakenImages] = useState<string[]>([]);
    const [isModalOpen, setModalOpen] = useState<boolean>(false);
    const [isIntroOpen, setIntroOpen] = useState<boolean>(true);
    const { isVisible, isLeaving, isCorrect, messageId, text, showMessage } = useMessageBox();

    // used to prevent double submission
    const [submitLocked, setSubmitLocked] = useState(false);

    // represents which images the player has selected to guess
    const [selected, setSelected] = useState<string[]>(initialSelected); // none selected
    const toggleSelected = (value: string) => {
        if (selected.includes(value)) {
            // remove if already selected
            setSelected(selected.filter((v) => v !== value));
            setSubmitLocked(false);
        } else {
            // add if not selected unless already full
            if (selected.length === 4) return;
            setSelected([...selected, value]);
            setSubmitLocked(false);
        }
    };

    // contains which groups the player has guessed correctly
    const [solvedGroups, setSolvedGroups] = useState<string[]>([]); // none solved
    const solvedGroupData = gameData.groups.filter(({ author }) =>
        solvedGroups.includes(author),
    );

    // button event functions
    const onShuffle = () => {
        setRemainingImages(shuffle(remainingImages));
    };
    const onDeselectAll = () => {
        setSelected([]);
        setShakenImages([]);
        setSubmitLocked(false);
    };
    const onReveal = () => {
        setSolvedGroups(gameData.groups.map((image) => image.author));
        setRemainingImages([]);
        setShakenImages([]);
        setSelected([]);
        setModalOpen(true);
    };
    const onReturnToFinalPhoto = () => {
        setModalOpen(true);
    }
    // back to a fresh, reshuffled board (the intro is not shown again)
    const onRestart = () => {
        setRemainingImages(shuffle(gameData.images));
        setSolvedGroups([]);
        setSelected([]);
        setShakenImages([]);
        setSubmitLocked(false);
        setModalOpen(false);
    };
    const onSubmit = () => {
        // do the selected images match a image group?
        // todo: minor improvement ~ skip already correct groups
        setShakenImages([]);
        const matchedGroup = gameData.groups.find(({ images }) =>
            images.every((image) => selected.includes(image)),
        );
        const oneAway = gameData.groups.find(({ images }) =>
            (images.filter(item => !selected.includes(item)).length === 1)
        );

        if (matchedGroup) {
            showMessage(true, 2500, matchedGroup.author);
            setSelected([]);
            setSolvedGroups([...solvedGroups, matchedGroup.author]);
            if (solvedGroups.length + 1 === numberGroups) {
                setModalOpen(true);
            }

            // Re-order the remaining images on the top row into the spots made vacant by the selected images.
            //   This results in a slick-minimal animation of only the top images moving down.
            // First get the remaining top row images
            const topRowImages = remainingImages
                .slice(0, 4) // take the first four
                .filter((image) => !matchedGroup.images.includes(image));
            // Now take the bottom images and use map to...
            const bottomImages = remainingImages
                .slice(4) // skip the first four
                .map((image) => {
                    if (matchedGroup.images.includes(image)) {
                        return topRowImages.shift()!; // replace with image from the top
                    } else {
                        return image; // do nothing to other images
                    }
                });
            setRemainingImages(bottomImages);
        } else {
            setShakenImages([]);
            requestAnimationFrame(() => {
                setShakenImages(selected);
            });
            setSubmitLocked(true);
            if (oneAway) {
                showMessage(false, 2500, oneAway.author);
            }
        }
    };


    return (
        <>
            <Intro
                isOpen={isIntroOpen}
                onClose={() => setIntroOpen(false)}
                hasCloseBtn={true}/>
            <MessageBox isVisible={isVisible} isLeaving={isLeaving} isCorrect={isCorrect} messageId={messageId} text={text}/>
            {/* size container: the board scales its tiles to fit this box (see Board.scss) */}
            <div className="board-area">
                <div className="board-stack">
                    <Board
                        images={remainingImages}
                        selected={selected}
                        solvedGroupData={solvedGroupData}
                        toggleSelected={toggleSelected}
                        shakenImages={shakenImages}
                    />
                    {(solvedGroups.length < numberGroups) ? (
                        <div className="controls">
                            <button onClick={onShuffle}>Shuffle</button>
                            <button disabled={selected.length === 0} onClick={onDeselectAll}>
                                Deselect All
                            </button>
                            <button
                                disabled={submitLocked || selected.length < 4}
                                onClick={onSubmit}
                            >
                                Submit
                            </button>
                            <button onClick={onReveal} className={"button-reveal"}>
                                Solutions
                            </button>
                        </div>
                    ) : (
                        <>
                        <div className="controls">
                            <button onClick={onReturnToFinalPhoto} className="button-final-photo">
                                Show Final Photo
                            </button>
                            <button onClick={onRestart} className="button-restart">
                                Restart
                            </button>
                        </div>
                        <Modal
                            isOpen={isModalOpen}
                            onClose={() => setModalOpen(false)}
                            hasCloseBtn={true}>
                        </Modal>
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default Game;
