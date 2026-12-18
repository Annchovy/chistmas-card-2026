// UI sound effects for the picture tiles.
//
// Hover: a short wooden nutcracker tick. Click: the bell.
// Denied (clicking a 5th tile while 4 are selected): a muffled bell, low "uh-uh".
// Wrong (submitting a guess with fewer than 3 correct): a tuba "zonk" with a dull bell clunk.
// Hint: a soft chime for "add these" hints; "remove these" hints reuse the denied bell.
// Hover sounds only play on devices with a real mouse/trackpad, and browsers only allow
// sound after the first click on the page (the intro's Start button).
//
// Uses the Web Audio API: each sound is downloaded and decoded once, up front, and then
// played from memory. That starts sounds with almost no delay (plain <audio> elements can
// lag ~100 ms, especially in Safari) and avoids creating a media element per hover.

const AUDIO_PATH = "/christmas-card-2026/audio/generic"; // same base path as BASE_PATH elsewhere

const HOVER_SOUND = { url: `${AUDIO_PATH}/hover-nutcracker-tick.mp3`, volume: 0.5 }; // volume 0..1
const CLICK_SOUND = { url: `${AUDIO_PATH}/bell.mp3`, volume: 0.5 };
const DENIED_SOUND = { url: `${AUDIO_PATH}/denied-muffled-bell.mp3`, volume: 0.5 };
const WRONG_SOUND = { url: `${AUDIO_PATH}/wrong-tuba-zonk.mp3`, volume: 0.5 }; // low "bwah-bwaaah" + dull bell clunk
const HINT_SOUND = { url: `${AUDIO_PATH}/hint-chime.mp3`, volume: 0.5 };

type Sound = { url: string; volume: number };

const canHover = () => window.matchMedia("(hover: hover)").matches;

// One shared audio context; it starts "suspended" until the first user gesture.
const context = typeof AudioContext !== "undefined" ? new AudioContext() : null;

// Download + decode every sound once, as soon as the module loads.
const buffers = new Map<string, Promise<AudioBuffer | null>>();
const load = (url: string) => {
    if (!context) return Promise.resolve(null);
    if (!buffers.has(url)) {
        buffers.set(
            url,
            fetch(url)
                .then((r) => r.arrayBuffer())
                .then((data) => context.decodeAudioData(data))
                .catch((err) => {
                    console.error("Could not load sound:", url, err);
                    return null;
                }),
        );
    }
    return buffers.get(url)!;
};
[HOVER_SOUND, CLICK_SOUND, DENIED_SOUND, WRONG_SOUND, HINT_SOUND].forEach(({ url }) => load(url));

// Wake the audio context on the first click/tap/key anywhere (browsers require a gesture).
let resuming: Promise<void> | null = null;
const unlock = () => {
    if (context && context.state === "suspended" && !resuming) {
        resuming = context.resume().catch(() => {}).finally(() => (resuming = null));
    }
};
["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach((type) => window.addEventListener(type, unlock, { capture: true }));

// Fire and forget: overlapping plays are fine, nothing ever waits for a sound.
const play = ({ url, volume }: Sound) => {
    if (!context) return;
    // before any gesture: stay silent (rather than queueing sounds that would play later)
    if (context.state !== "running" && !resuming) return;
    Promise.all([load(url), resuming]).then(([buffer]) => {
        if (!buffer || context.state !== "running") return;
        const source = context.createBufferSource();
        const gain = context.createGain();
        source.buffer = buffer;
        gain.gain.value = volume;
        source.connect(gain).connect(context.destination);
        source.start();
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

export const soundOnWrong = () => {
    play(WRONG_SOUND);
};

export const soundOnHintAdd = () => {
    play(HINT_SOUND);
};

export const soundOnHintRemove = () => {
    play(DENIED_SOUND);
};
