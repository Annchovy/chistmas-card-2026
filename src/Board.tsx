import { useAutoAnimate } from "@formkit/auto-animate/react";

import "./Board.scss";
import Item from "./Item.tsx";
import SolvedGroup from "./SolvedGroup.tsx";
import type { ImageGroup } from "./Game.tsx";
import { cardName, type Hint } from "./hints.ts";

const BASE_PATH = "/christmas-card-2026/";

type BoardProps = {
  images: string[];
  selected: string[];
  toggleSelected: (value: string) => void;
  solvedGroupData: ImageGroup[];
  shakenImages: string[];
  hint: (Hint & { id: number }) | null; // the hint on screen, if any
};

const Board = ({
    images,
    selected,
    solvedGroupData,
    toggleSelected,
    shakenImages,
    hint,
}: BoardProps) => {
  const [parent] = useAutoAnimate({ duration: 400 });

  return (
    <div ref={parent} className={"board"}>
      {solvedGroupData.map((item) => (
        <SolvedGroup key={item.description} solvedGroup={item} />
      ))}
      {images.map((image) => (
        <Item
          key={image}
          card={image}
          hintKind={hint && hint.kind !== "submit" && hint.cards.includes(image) ? hint.kind : null}
          hintId={hint?.id}
          itemOnClick={() => {
            toggleSelected(image);
          }}
          selected={selected.includes(image)}
          blocked={!selected.includes(image) && selected.length >= 4}
          shaken={shakenImages.includes(image)}
        >
          <img src={`${BASE_PATH}images/${image}`} alt={cardName(image)}
               onError={() => console.error("Image failed:", image)}/>

        </Item>
      ))}
    </div>
  );
};

export default Board;
