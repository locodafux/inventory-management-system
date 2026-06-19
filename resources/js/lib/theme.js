export const THEME_STORAGE_KEY = 'ims-theme';

export const themes = Object.freeze({
    light: 'light',
    dark: 'dark',
    system: 'system',
});

export function isTheme(value) {
    return Object.values(themes).includes(value);
}

export function getStoredTheme() {
    if (typeof window === 'undefined') {
        return null;
    }

    const value = window.localStorage.getItem(THEME_STORAGE_KEY);

    return isTheme(value) ? value : null;
}

export function getSystemTheme() {
    if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
        return themes.dark;
    }

    return themes.light;
}

export function resolveTheme(theme) {
    return theme === themes.system ? getSystemTheme() : theme;
}

export function applyTheme(theme) {
    if (typeof document === 'undefined') {
        return themes.light;
    }

    const nextTheme = isTheme(theme) ? theme : themes.system;
    const resolvedTheme = resolveTheme(nextTheme);
    const root = document.documentElement;

    root.dataset.theme = nextTheme;
    root.classList.toggle('dark', resolvedTheme === themes.dark);
    root.style.colorScheme = resolvedTheme;

    return resolvedTheme;
}
