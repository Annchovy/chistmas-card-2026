import classNames from "classnames";
import "./Item.scss";
import type { ReactNode } from "react";
import { soundOnClick, soundOnHover } from "./sounds.ts";

type ItemProps = {
  children: ReactNode;
  selected: boolean;
  itemOnClick: () => void;
  shaken: boolean;
};

const Item = ({ children, selected, itemOnClick, shaken }: ItemProps) => (
  <div className={classNames("item", { selected, shaken })}>
    <button
      onMouseEnter={soundOnHover}
      onClick={() => {
        soundOnClick();
        itemOnClick();
      }}
    >
      {children}
    </button>
  </div>
);

export default Item;
