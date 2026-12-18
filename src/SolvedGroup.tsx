import classNames from "classnames";
import type { CSSProperties } from "react";
import "./SolvedGroup.scss";
import type { ImageGroup } from "./Game.tsx";

export type SolvedGroupProps = {
  solvedGroup: ImageGroup;
};

const BASE_PATH = "/christmas-card-2026/";

const SolvedGroup = ({ solvedGroup }: SolvedGroupProps) => (
  // focusable, so touch screens (tap) and keyboards can show the original pictures too
  <div className={classNames("solved-group", solvedGroup.className)} tabIndex={0}>
    <div className={"title"}>{solvedGroup.author}</div>
    <div className={"portrait"}>
        <img src={`${BASE_PATH}images/${solvedGroup.final_photo}`} alt={solvedGroup.final_photo}/>
    </div>
    <div className={"images"}>
        {solvedGroup.images.map((image, index) =>
        <img key={index} src={`${BASE_PATH}images/${image}`} alt={image}/>)}
    </div>
      <div className={"description"}>{solvedGroup.description}</div>
    {/* on hover/focus: the four pictures again, at tile size, laid out like the board */}
    <div className="originals" aria-hidden="true">
        {solvedGroup.images.map((image, index) =>
        <img key={index} src={`${BASE_PATH}images/${image}`} alt="" style={{ "--i": index } as CSSProperties}/>)}
    </div>
  </div>
);

export default SolvedGroup;
