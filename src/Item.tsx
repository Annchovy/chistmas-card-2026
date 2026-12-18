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
  card: string; // image path, used to find the tile for hint animations
  hintKind: "+" | "-" | null; // shown as a green "+" / red "−" badge while a hint is on screen
  hintId?: number; // changes on every hint press, restarting the badge animation
};

// Hint badge: a Christmas bauble (green "+" / red "−") with a gold cap and loop, a soft shine
// and two little sparkles. Colours come from CSS (--hint-color), so no gradient ids are needed.
const HintBauble = ({ kind }: { kind: "+" | "-" }) => (
  <svg className="hint-badge" viewBox="0 0 100 116" aria-hidden="true">
    {/* loop and gold cap */}
    <circle cx="50" cy="9" r="6" fill="none" stroke="#e8c15a" strokeWidth="3.5" />
    <rect x="38" y="13" width="24" height="13" rx="3" fill="#e0b13e" />
    <path d="M43 15v9M50 15v9M57 15v9" stroke="#b8862a" strokeWidth="2" />
    {/* the ball: base colour, darker lower rim, white frost edge and a shine */}
    <circle className="bauble" cx="50" cy="70" r="42" />
    <path d="M10 76a42 42 0 0 0 80 0a46 40 0 0 1-80 0Z" fill="#000" opacity="0.22" />
    <circle cx="50" cy="70" r="40" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="1 6.5" strokeLinecap="round" opacity="0.85" />
    <ellipse cx="34" cy="50" rx="11" ry="6.5" fill="#fff" opacity="0.4" transform="rotate(-35 34 50)" />
    {/* the symbol, with a soft dark edge so it reads on both colours */}
    <path d={kind === "+" ? "M50 52v36M32 70h36" : "M32 70h36"} stroke="#000" strokeOpacity="0.25" strokeWidth="14" strokeLinecap="round" />
    <path d={kind === "+" ? "M50 52v36M32 70h36" : "M32 70h36"} stroke="#fff" strokeWidth="10" strokeLinecap="round" />
    {/* sparkles */}
    <path className="sparkle" d="M88 26l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5Z" fill="#fff" />
    <path className="sparkle" d="M12 30l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8Z" fill="#fff" />
  </svg>
);

const Item = ({ children, selected, blocked, itemOnClick, shaken, card, hintKind, hintId }: ItemProps) => (
  <div className={classNames("item", { selected, blocked, shaken })} data-card={card}>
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
      {hintKind && (
        <span key={hintId} className={classNames("hint-mark", hintKind === "+" ? "hint-add" : "hint-remove")} aria-hidden="true">
          <HintBauble kind={hintKind} />
        </span>
      )}
    </button>
  </div>
);

export default Item;
