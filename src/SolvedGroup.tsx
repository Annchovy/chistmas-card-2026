import classNames from "classnames";
import "./SolvedGroup.scss";
import type { ImageGroup } from "./Game.tsx";

export type SolvedGroupProps = {
  solvedGroup: ImageGroup;
};

const BASE_PATH = "/christmas-card-2026/";

const SolvedGroup = ({ solvedGroup }: SolvedGroupProps) => (
  <div className={classNames("solved-group", solvedGroup.className)}>
    <div className={"title"}>{solvedGroup.author}</div>
    <div className={"portrait"}>
        <img src={`${BASE_PATH}images/${solvedGroup.final_photo}`} alt={solvedGroup.final_photo}/>
    </div>
    <div className={"images"}>
        {solvedGroup.images.map((image, index) =>
        <img key={index} src={`${BASE_PATH}images/${image}`} alt={image}/>)}
    </div>
      <div className={"description"}>{solvedGroup.description}</div>
  </div>
);

export default SolvedGroup;
