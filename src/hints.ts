// Hint rules. A hint never changes the game: it only says which cards to look at.
//
//   "+"      add these cards          (soft chime, green badge)
//   "-"      remove these cards       (muffled bell, red badge)
//   "submit" the selection is a group (Submit button wiggles, chime)
//
// Selected | situation          | hint
// ---------+--------------------+--------------------------------------------------
//    0     |                    | + 2 cards of a random unsolved person
//    1     |                    | + 1 of the 3 matching cards
//    2     | same person        | + a 3rd card of that person
//    2     | different people   | - one of the two, at random
//    3     | all same person    | + the 4th card
//    3     | 2 + 1              | - the odd one out
//    3     | 1 + 1 + 1          | - all three
//    4     | all same person    | submit
//    4     | 3 + 1              | - the odd one out
//    4     | 2 + 2              | - one pair, at random
//    4     | 2 + 1 + 1          | - the two unpaired cards
//    4     | 1 + 1 + 1 + 1      | - all four
//
// Pressing again with the same selection shows the same hint again: random choices are made
// once per selection (see HintChoices) and only change when the selection changes.

import shuffle from "lodash.shuffle";

export type HintKind = "+" | "-" | "submit";
export type Hint = { kind: HintKind; cards: string[] };

type Group = { author: string; images: string[] };

// Random choices for one selection: a fixed shuffled order of the unsolved people and cards.
// Every "pick at random" below takes the first match in these orders.
export type HintChoices = { people: string[]; cards: string[] };

export const makeHintChoices = (unsolved: Group[]): HintChoices => ({
    people: shuffle(unsolved.map((g) => g.author)),
    cards: shuffle(unsolved.flatMap((g) => g.images)),
});

export const computeHint = (unsolved: Group[], selected: string[], choices: HintChoices): Hint | null => {
    const authorOf = new Map(unsolved.flatMap((g) => g.images.map((img) => [img, g.author] as const)));
    const inOrder = (cards: string[]) => choices.cards.filter((c) => cards.includes(c));
    const cardsOf = (author: string) => unsolved.find((g) => g.author === author)?.images ?? [];
    const unselectedOf = (author: string) => inOrder(cardsOf(author).filter((c) => !selected.includes(c)));

    // selected cards per person, people in the fixed random order
    const byPerson = choices.people
        .map((author) => ({ author, cards: inOrder(selected.filter((c) => authorOf.get(c) === author)) }))
        .filter((p) => p.cards.length > 0);
    const n = selected.length;

    if (n === 0) {
        const person = choices.people[0];
        if (!person) return null; // nothing left to solve
        return { kind: "+", cards: unselectedOf(person).slice(0, 2) };
    }

    // all selected cards belong to one person
    if (byPerson.length === 1) {
        if (n === 4) return { kind: "submit", cards: [] };
        return { kind: "+", cards: unselectedOf(byPerson[0].author).slice(0, 1) };
    }

    // from here on, the selection mixes people: hint at what to remove
    if (n === 2) return { kind: "-", cards: [inOrder(selected)[0]] }; // either one, at random

    const largest = Math.max(...byPerson.map((p) => p.cards.length));
    if (largest === 1) return { kind: "-", cards: inOrder(selected) }; // nothing belongs together

    const pairsOrMore = byPerson.filter((p) => p.cards.length === largest);
    if (pairsOrMore.length > 1) return { kind: "-", cards: pairsOrMore[0].cards }; // 2 + 2: one pair

    // 2 + 1, 3 + 1, 2 + 1 + 1: everything outside the biggest set
    const keep = pairsOrMore[0].author;
    return { kind: "-", cards: inOrder(selected.filter((c) => authorOf.get(c) !== keep)) };
};

// Card / Submit "hop": a little vertical bounce, deliberately unlike the sideways wrong-guess shake.
// Uses the `translate` property, which neither the shake (.item transform) nor hover (scale/rotate) touch.
export const HINT_DURATION_MS = 1200;

export const hintHop = (el: Element | null) => {
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.animate(
        [
            { translate: "0 0" },
            { translate: "0 -9%", offset: 0.12 },
            { translate: "0 0", offset: 0.26 },
            { translate: "0 -6%", offset: 0.38 },
            { translate: "0 0", offset: 0.5 },
            { translate: "0 -3%", offset: 0.6 },
            { translate: "0 0", offset: 0.7 },
            { translate: "0 0" },
        ],
        { duration: HINT_DURATION_MS, easing: "ease-in-out" },
    );
};

// Short readable name for a card, also used as its alt text: "Amy/camping.png" -> "camping"
export const cardName = (image: string) => image.split("/").pop()!.replace(/\.[^.]+$/, "");
