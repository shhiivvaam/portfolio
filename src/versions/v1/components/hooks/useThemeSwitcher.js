import { useEffect, useState } from 'react'

const apply = (dark) => document.documentElement.classList.toggle("dark", dark);

// Follows the system theme until the user toggles; only then is the choice persisted.
const useThemeSwitcher = () => {
    const [mode, setModeState] = useState("");

    useEffect(() => {
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const sync = () => {
            const saved = window.localStorage.getItem("theme");
            const dark = saved ? saved === "dark" : mq.matches;
            setModeState(dark ? "dark" : "light");
            apply(dark);
        };
        sync();
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
    }, []);

    const setMode = (next) => {
        window.localStorage.setItem("theme", next);
        apply(next === "dark");
        setModeState(next);
    };

    return [mode, setMode];
}

export default useThemeSwitcher;
