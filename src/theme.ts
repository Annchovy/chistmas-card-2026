// Light/dark theme: follows the system setting until the player picks one with the toggle.
// The theme lives on <html data-theme="light|dark"> (first set by the inline script in
// index.html, before the first paint); index.css swaps the colour tokens on it.
import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const systemQuery = window.matchMedia("(prefers-color-scheme: light)");
const systemTheme = (): Theme => (systemQuery.matches ? "light" : "dark");

const readSaved = (): Theme | null => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved === "light" || saved === "dark" ? saved : null;
    } catch {
        return null; // storage blocked (e.g. some private modes): just follow the system
    }
};

const save = (theme: Theme | null) => {
    try {
        if (theme) localStorage.setItem(STORAGE_KEY, theme);
        else localStorage.removeItem(STORAGE_KEY);
    } catch {
        /* not persisted, still applied for this visit */
    }
};

export const useTheme = () => {
    const [saved, setSaved] = useState<Theme | null>(readSaved);
    const [system, setSystem] = useState<Theme>(systemTheme);
    const theme = saved ?? system;

    // keep following live system changes while no choice is saved
    useEffect(() => {
        const onChange = () => setSystem(systemTheme());
        systemQuery.addEventListener("change", onChange);
        return () => systemQuery.removeEventListener("change", onChange);
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const toggleTheme = () => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        // switching back to what the system says = follow the system again
        const choice = next === system ? null : next;
        save(choice);
        setSaved(choice);
    };

    return { theme, toggleTheme };
};
