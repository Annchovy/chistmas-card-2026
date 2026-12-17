// UI sound effects for the picture tiles.
//
// Hover: a short wooden nutcracker tick. Click: the bell.
// Denied (clicking a 5th tile while 4 are selected): a muffled bell, low "uh-uh".
// Hover sounds only play on devices with a real mouse/trackpad, and browsers only allow
// sound after the first click on the page (the intro's Start button).

const AUDIO_PATH = "/christmas-card-2026/audio/generic"; // same base path as BASE_PATH elsewhere

const HOVER_SOUND = { url: `${AUDIO_PATH}/hover-nutcracker-tick.mp3`, volume: 0.5 }; // volume 0..1
const CLICK_SOUND = { url: `${AUDIO_PATH}/bell.mp3`, volume: 0.5 };
const DENIED_SOUND = { url: `${AUDIO_PATH}/denied-muffled-bell.mp3`, volume: 0.5 };

const canHover = () => window.matchMedia("(hover: hover)").matches;

// Each play uses its own Audio element, so quick successive sounds overlap
// instead of cutting each other off (files are cached after the first load).
const play = ({ url, volume }: { url: string; volume: number }) => {
    const audio = new Audio(url);
    audio.volume = volume;
    audio.play().catch(() => {
        // ignored: blocked before the first user interaction
    });
};

export const soundOnHover = () => {
    if (canHover()) play(HOVER_SOUND);
};

export const soundOnClick = () => {
    play(CLICK_SOUND);
};

export const soundOnDenied = () => {
    play(DENIED_SOUND);
};
