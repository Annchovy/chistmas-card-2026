import classNames from "classnames";
import "./Item.scss";
import type { ReactNode } from "react";
import { soundOnClick, soundOnDenied, soundOnHover } from "./sounds.ts";

type ItemProps = {
  children: ReactNode;
  selected: boolean;
  // true when four other tiles are already selected, so this one can't be added
  blocked: boolean;
  itemOnClick: () => void;
  shaken: boolean;
};

const Item = ({ children, selected, blocked, itemOnClick, shaken }: ItemProps) => (
  <div className={classNames("item", { selected, blocked, shaken })}>
    <button
      onMouseEnter={soundOnHover}
      onClick={() => {
        if (blocked) {
          soundOnDenied();
          return;
        }
        soundOnClick();
        itemOnClick();
      }}
    >
      {children}
    </button>
  </div>
);

export default Item;
