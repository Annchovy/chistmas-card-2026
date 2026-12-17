import { useAutoAnimate } from "@formkit/auto-animate/react";

import "./Board.scss";
import Item from "./Item.tsx";
import SolvedGroup from "./SolvedGroup.tsx";
import type { ImageGroup } from "./Game.tsx";

const BASE_PATH = "/christmas-card-2026/";

type BoardProps = {
  images: string[];
  selected: string[];
  toggleSelected: (value: string) => void;
  solvedGroupData: ImageGroup[];
  shakenImages: string[];
};

const Board = ({
    images,
    selected,
    solvedGroupData,
    toggleSelected,
    shakenImages,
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
          itemOnClick={() => {
            toggleSelected(image);
          }}
          selected={selected.includes(image)}
          blocked={!selected.includes(image) && selected.length >= 4}
          shaken={shakenImages.includes(image)}
        >
          <img src={`${BASE_PATH}images/${image}`} alt={image} className="w-full h-full object-cover"
               onLoad={() => console.log("Image loaded:", image)}
               onError={() => console.error("Image failed:", image)}/>

        </Item>
      ))}
    </div>
  );
};

export default Board;
