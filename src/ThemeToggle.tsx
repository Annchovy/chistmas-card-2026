import { useTheme } from "./theme.ts";
import "./ThemeToggle.scss";

// Round button in the top-right corner: shows a moon in dark mode, a sun in light mode.
const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    return (
        <button className="theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className={theme}>
                {/* sun: a disc with rays; in dark mode a second disc bites it into a crescent moon */}
                <mask id="theme-toggle-moon">
                    <rect width="24" height="24" fill="#fff"/>
                    <circle className="bite" cx="24" cy="2" r="8" fill="#000"/>
                </mask>
                <circle className="disc" cx="12" cy="12" r="5" fill="currentColor" mask="url(#theme-toggle-moon)"/>
                <g className="rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
                </g>
            </svg>
        </button>
    );
};

export default ThemeToggle;
