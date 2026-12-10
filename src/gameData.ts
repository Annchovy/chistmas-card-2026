import { ImageGroup } from "./Game.tsx";

export interface GameData {
  images: string[];
  groups: ImageGroup[];
}


export const gameData: GameData = {
  images: [
      // Hauke
      /*"Hauke/giraffe.png",
      "Hauke/kangaroo.png",
      "Hauke/owl.png",
      "Hauke/penguin.png",

      // Helwig
      "Helwig/piano.png",
      "Helwig/art.png",
      "Helwig/monstera.png",
      "Helwig/hike.png",

      // Noeska
      "Noeska/shawl.png",
      "Noeska/sourdough.png",
      "Noeska/starter.png",
      "Noeska/sweater.png",

      // Roxy
      "Roxy/CHI25_Yokohama.png",
      "Roxy/EuroVis24_Odense.png",
      "Roxy/VIS25_Vienna.png",
      "Roxy/VIS26_Boston.png",

      // Thomas
      "Thomas/cell.png",
      "Thomas/move.png",
      "Thomas/coffee.png",
      "Thomas/tSNE_large.gif",*/

      // Jan
      "Jan/dna.png",
      "Jan/hi_c_matrix.png",
      "Jan/hierarchy.png",
      "Jan/interactions.png",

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
  ],
  groups: [
    {
        description: "Hauke",
        className: "Hauke",
        images: ["Hauke/giraffe.png",
          "Hauke/kangaroo.png",
          "Hauke/owl.png",
          "Hauke/penguin.png",],
    },
    {
        description: "Helwig",
        className: "Helwig",
        images: ["Helwig/piano.png",
            "Helwig/art.png",
            "Helwig/monstera.png",
            "Helwig/hike.png",],
    },
    {
        description: "Hanna",
        className: "Hanna",
        images: ["Hanna/salsa.png",
            "Hanna/tea.png",
            "Hanna/board_games.png",
            "Hanna/mixer.png",],
    },
    {
        description: "Thomas",
        className: "Thomas",
        images: ["Thomas/cell.png",
            "Thomas/move.png",
            "Thomas/coffee.png",
            "Thomas/tSNE_large.gif",],
    },
    {
        description: "Noeska",
        className: "Noeska",
        images: ["Noeska/shawl.png",
          "Noeska/sourdough.png",
          "Noeska/starter.png",
          "Noeska/sweater.png",],
    },
    {
        description: "Roxy",
        className: "Roxy",
        images: ["Roxy/CHI25_Yokohama.png",
          "Roxy/EuroVis24_Odense.png",
          "Roxy/VIS25_Vienna.png",
          "Roxy/VIS26_Boston.png",],
    },
    {
        description: "Amy",
        className: "Amy",
        images: ["Amy/camping.png",
          "Amy/fika.png",
          "Amy/knitting.png",
          "Amy/nap.png",],
    },
    {
        description: "Jan",
        className: "Jan",
        images: ["Jan/dna.png",
          "Jan/hi_c_matrix.png",
          "Jan/hierarchy.png",
          "Jan/interactions.png",],
    },
  ],
};
