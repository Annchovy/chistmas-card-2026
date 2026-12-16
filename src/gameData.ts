import { ImageGroup } from "./Game.tsx";

export interface GameData {
  images: string[];
  groups: ImageGroup[];
}


export const gameData: GameData = {
  images: [
      // Amy
      "Amy/camping.png",
      "Amy/fika.png",
      "Amy/knitting.png",
      "Amy/nap.png",

      // Hanna
      "Hanna/board_games.png",
      "Hanna/mixer.png",
      "Hanna/salsa.png",
      "Hanna/tea.png",

      // Hauke
      "Hauke/giraffe.png",
      "Hauke/kangaroo.png",
      "Hauke/owl.png",
      "Hauke/penguin.png",

      // Helwig
      "Helwig/piano.png",
      "Helwig/art.png",
      "Helwig/monstera.png",
      "Helwig/hike.png",

      // Jan
      "Jan/mushrooms01.png",
      "Jan/mushrooms02.png",
      "Jan/mushrooms03.png",
      "Jan/mushrooms04.png",

      // Roxy
      "Roxy/EuroVis24_Odense.png",
      "Roxy/CHI25_Yokohama.png",
      "Roxy/VIS25_Vienna.png",
      "Roxy/VIS26_Boston.png",

      // Noeska
      "Noeska/shawl.png",
      "Noeska/sourdough.png",
      "Noeska/starter.png",
      "Noeska/sweater.png",

      // Thomas
      "Thomas/cell.png",
      "Thomas/move.png",
      "Thomas/coffee.png",
      "Thomas/tSNE_large.gif",

      //Laura
      "Laura/Bakstehuset.png",
      "Laura/Basel.png",
      "Laura/Bkb.png",
      "Laura/Echemo.png"

  ],
  groups: [
    {    author: "Hauke",
        description: "E-Raser",
        final_photo: "Hauke/Hauke.gif",
        className: "Hauke",
        images: ["Hauke/giraffe.png",
          "Hauke/kangaroo.png",
          "Hauke/owl.png",
          "Hauke/penguin.png",],
    },
    {   author: "Helwig",
        description: "Beyond science: fine arts, music, hiking, and living in a micro-jungle! :-)",
        final_photo: "Helwig/Helwig.png",
        className: "Helwig",
        images: ["Helwig/art.png",
            "Helwig/piano.png",
            "Helwig/hike.png",
            "Helwig/monstera.png",],
    },
    {   author: "Hanna",
        description: "Hanna’s pastimes: salsa, board games, dj-mixer, tea",
        final_photo: "Hanna/Hanna.png",
        className: "Hanna",
        images: ["Hanna/salsa.png",
            "Hanna/tea.png",
            "Hanna/board_games.png",
            "Hanna/mixer.png",],
    },
    {   author: "Thomas",
        description: "Typical Thomas",
        final_photo: "Thomas/Thomas.png",
        className: "Thomas",
        images: ["Thomas/cell.png",
            "Thomas/move.png",
            "Thomas/coffee.png",
            "Thomas/tSNE_large.gif",],
    },
    {   author: "Noeska",
        description: "Some of Noeska’s cozy hobby creations that start with an S",
        final_photo: "Noeska/Noeska.png",
        className: "Noeska",
        images: ["Noeska/shawl.png",
          "Noeska/sourdough.png",
          "Noeska/starter.png",
          "Noeska/sweater.png",],
    },
    {   author: "Roxy",
        description: "Past conference destinations: EuroVis24, CHI25, VIS25, VIS26",
        final_photo: "Roxy/Roxy.png",
        className: "Roxy",
        images: ["Roxy/EuroVis24_Odense.png",
            "Roxy/CHI25_Yokohama.png",
          "Roxy/VIS25_Vienna.png",
          "Roxy/VIS26_Boston.png",],
    },
    {   author: "Amy",
        description: "Amy takes a break: camping, fika (coffee break), knitting, napping",
        final_photo: "Amy/Amy.png",
        className: "Amy",
        images: ["Amy/camping.png",
          "Amy/fika.png",
          "Amy/knitting.png",
          "Amy/nap.png",],
    },
    {   author: "Jan",
        description: "Have a spore-tacular Christmas! Conocybe sp.; Suillus grevillei; Amanita rubescens; Laetiporus sulphureus",
        final_photo: "Jan/Jan.png",
        className: "Jan",
        images: ["Jan/mushrooms01.png",
          "Jan/mushrooms02.png",
          "Jan/mushrooms03.png",
          "Jan/mushrooms04.png",],
    },
    {   author: "Laura",
        description: "Delicious coffees and coffeehouses",
        final_photo: "Laura/Laura.png",
        className: "Laura",
        images: ["Laura/Bakstehuset.png",
          "Laura/Basel.png",
          "Laura/Bkb.png",
          "Laura/Echemo.png",],
    },
  ],
};
