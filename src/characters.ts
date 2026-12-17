// Character illustrations shown in the corner of the message boxes.
// Happy ones cheer a solved group, grumpy ones commiserate a near miss ("one away").
import santa from "./assets/illustrations/santa.svg";
import nisse from "./assets/illustrations/nisse.svg";
import julebukk from "./assets/illustrations/julebukk.svg";
import kvitebjorn from "./assets/illustrations/kvitebjorn.svg";
import krampus from "./assets/illustrations/krampus.svg";
import yuleCat from "./assets/illustrations/yule-cat.svg";
import grumpyReindeer from "./assets/illustrations/grumpy-reindeer.svg";
import troll from "./assets/illustrations/troll.svg";

export type Character = { name: string; src: string };

export const HAPPY_CHARACTERS: Character[] = [
    { name: "Santa", src: santa },
    { name: "Julenisse", src: nisse },
    { name: "Julebukk", src: julebukk },
    { name: "Kvitebjørn", src: kvitebjorn },
];

export const SAD_CHARACTERS: Character[] = [
    { name: "Krampus", src: krampus },
    { name: "Yule Cat", src: yuleCat },
    { name: "Grumpy reindeer", src: grumpyReindeer },
    { name: "Troll", src: troll },
];

// Random pick that never repeats the previous character of the same list.
const lastPick = new Map<Character[], Character>();
export const pickCharacter = (list: Character[]): Character => {
    const options = list.filter((c) => c !== lastPick.get(list));
    const choice = options[Math.floor(Math.random() * options.length)];
    lastPick.set(list, choice);
    return choice;
};
