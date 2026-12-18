import { ImageGroup, MessageGroup } from "./Game.tsx";

export interface GameData {
  images: string[];
  groups: ImageGroup[];
  messagesOneAway: MessageGroup[];
  messagesCorrect: MessageGroup[];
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
      "Thomas/music.jpg",
      "Thomas/tSNE_large.gif",

      //Laura
      "Laura/Bakstehuset.png",
      "Laura/Basel.png",
      "Laura/Bkb.png",
      "Laura/Echemo.png"

  ],
  groups: [
      {   author: "Amy",
          description: "Amy takes a break: camping, fika (coffee break), knitting, napping",
          final_photo: "Amy/Amy.png",
          className: "Amy",
          images: ["Amy/camping.png",
              "Amy/fika.png",
              "Amy/knitting.png",
              "Amy/nap.png",],
      },
      {   author: "Hanna",
          description: "Hanna's pastimes: salsa, board games, dj-mixer, tea 🍵",
          final_photo: "Hanna/Hanna.png",
          className: "Hanna",
          images: ["Hanna/salsa.png",
              "Hanna/tea.png",
              "Hanna/board_games.png",
              "Hanna/mixer.png",],
      },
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
    { author: "Jan",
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
    {   author: "Thomas",
        description: "Our newest member Thomas, bringing cells, reduced dimensions, and pre-streaming era music in his moving boxes.",
        final_photo: "Thomas/Thomas.png",
        className: "Thomas",
        images: ["Thomas/cell.png",
            "Thomas/tSNE_large.gif",
            "Thomas/music.jpg",
            "Thomas/move.png",],
    },
  ],
    messagesOneAway: [
        {text: "Майже правильно [Almost correct]", audio: "Hanna.m4a", author: "Hanna"},
        {text: "So close!", audio: "Amy.m4a", author: "Amy"},
        // original spelling: "Lipsește unul!" (ș and ț are not in the Christmas font)
        {text: "Lipseste unul! [You’re missing one!]", audio: "Roxy.m4a", author: "Roxy"},
        {text: "Ja, bijna! [Yes, almost!]", audio: "Noeska.m4a", author: "Noeska"},
        {text: "Nur noch eins! [Just one more!]", audio: "Thomas.m4a", author: "Thomas"},
        {text: "Des geht nå bessa [You can do better]", audio: "Helwig.m4a", author: "Helwig"},
        {text: "E e [no]", audio: "e_e_(no).wav", author: "Hauke"},
        {text: "No!", audio: "no.wav", author: "Laura"},
        // original spelling: "Špatně" (Š and ě are not in the Christmas font)
        {text: "Spatne [Wrong]", audio: "špatně_(wrong).wav", author: "Jan"}
    ],
    messagesCorrect: [
        {text: "Чудова робота [Great job]", audio: "Hanna.m4a", author: "Hanna"},
        {text: "You got it!", audio: "Amy.m4a", author: "Amy"},
        {text: "Bravo!", audio: "Roxy.m4a", author: "Roxy"},
        {text: "Goed gedaan! [Well done!]", audio: "Noeska.m4a", author: "Noeska"},
        {text: "Super!", audio: "Thomas.m4a", author: "Thomas"},
        {text: "Super! Bessa ois a sta am Schæd'l! [Great! Better than a stone onto your head!]", audio: "Helwig.m4a", author: "Helwig"},
        {text: "Wheeee!", audio: "wheeee_(happy).wav", author: "Hauke"},
        {text: "Yes!", audio: "yes.wav", author: "Laura"},
        // original spelling: "Dobře" (ř is not in the Christmas font)
        {text: "Dobre [Correct]", audio: "dobře_(correct).wav", author: "Jan"}
    ]
};
