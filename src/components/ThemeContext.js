import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
    // Default to 'dark' as per user preference for the "main" neon vibe
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined') {
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme) return savedTheme;
            return 'dark'; // Hardcode default to dark
        }
        return 'dark';
    });

    // Cursor Effect State
    const [cursorEffect, setCursorEffect] = useState(() => {
        if (typeof window !== 'undefined') {
            const savedEffect = localStorage.getItem('cursorEffect');
            if (savedEffect) return savedEffect;
            return 'confetti'; // Default
        }
        return 'confetti';
    });

    useEffect(() => {
        const root = window.document.documentElement;

        // Remove old class
        root.classList.remove('light', 'dark');

        // Add new class
        root.classList.add(theme);

        // Save to local storage
        localStorage.setItem('theme', theme);
        localStorage.setItem('cursorEffect', cursorEffect);

    }, [theme, cursorEffect]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const changeCursorEffect = (effect) => {
        setCursorEffect(effect);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, cursorEffect, changeCursorEffect }}>
            {children}
        </ThemeContext.Provider>
    );
};
