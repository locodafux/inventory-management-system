import {
    applyTheme,
    getStoredTheme,
    themes,
} from '@/lib/theme';
import { createAppTheme } from '@/theme';
import {
    CssBaseline,
    ThemeProvider as MuiThemeProvider,
} from '@mui/material';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setThemeState] = useState(() => {
        if (typeof document !== 'undefined') {
            return document.documentElement.dataset.theme || themes.system;
        }

        return themes.system;
    });
    const [resolvedTheme, setResolvedTheme] = useState(() => applyTheme(theme));

    useEffect(() => {
        const storedTheme = getStoredTheme();

        if (storedTheme && storedTheme !== theme) {
            setThemeState(storedTheme);
        }
    }, []);

    useEffect(() => {
        const nextResolvedTheme = applyTheme(theme);

        setResolvedTheme(nextResolvedTheme);
        window.localStorage.setItem('ims-theme', theme);

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        if (theme !== themes.system) {
            return undefined;
        }

        const syncSystemTheme = () => {
            setResolvedTheme(applyTheme(themes.system));
        };

        mediaQuery.addEventListener('change', syncSystemTheme);

        return () => mediaQuery.removeEventListener('change', syncSystemTheme);
    }, [theme]);

    const value = useMemo(
        () => ({
            theme,
            resolvedTheme,
            setTheme: setThemeState,
        }),
        [theme, resolvedTheme],
    );
    const muiTheme = useMemo(() => createAppTheme(resolvedTheme), [resolvedTheme]);

    return (
        <ThemeContext.Provider value={value}>
            <MuiThemeProvider theme={muiTheme}>
                <CssBaseline />
                {children}
            </MuiThemeProvider>
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider.');
    }

    return context;
}
