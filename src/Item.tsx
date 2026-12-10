import classNames from "classnames";
import "./Item.scss";
import type { ReactNode } from "react";

type ItemProps = {
  children: ReactNode;
  selected: boolean;
  itemOnClick: () => void;
  shaken: boolean;
};

const Item = ({ children, selected, itemOnClick, shaken }: ItemProps) => (
  <div className={classNames("item", { selected, shaken })}>
    <button onClick={itemOnClick}>{children}</button>
  </div>
);

export default Item;
