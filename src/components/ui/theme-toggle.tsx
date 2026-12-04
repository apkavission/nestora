
"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <button
                aria-label="Change theme"
                className="h-10 w-10 rounded-full border border-stone-200 dark:border-stone-700"
            />
        );
    }

    const isDark = (theme === "system" ? resolvedTheme : theme) === "dark";

    return (

        <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title="Change appearance"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition-all duration-500 hover:scale-110 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-white dark:hover:bg-stone-800"
        >
            <span
                className={`theme-icon inline-flex transition-transform duration-500 ${isDark ? "rotate-180" : "rotate-0"
                    }`}
            >
                {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </span>
        </button>

    );
}
