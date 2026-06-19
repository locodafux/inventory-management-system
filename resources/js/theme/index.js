import { alpha, createTheme } from '@mui/material/styles';

const baseTypography = {
    fontFamily: [
        'IBM Plex Sans',
        'Inter',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'sans-serif',
    ].join(','),
    h1: {
        fontSize: '2rem',
        fontWeight: 700,
        lineHeight: 1.08,
        letterSpacing: '-0.02em',
    },
    h2: {
        fontSize: '1.4rem',
        fontWeight: 700,
        lineHeight: 1.18,
        letterSpacing: '-0.01em',
    },
    h3: {
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: 1.35,
        letterSpacing: '0.01em',
    },
    body1: {
        fontSize: '0.98rem',
        lineHeight: 1.6,
    },
    body2: {
        fontSize: '0.875rem',
        lineHeight: 1.5,
    },
    button: {
        fontSize: '0.875rem',
        fontWeight: 600,
        textTransform: 'none',
    },
};

function getPalette(mode) {
    const light = {
        primary: { main: '#2563EB', dark: '#1D4ED8', light: '#60A5FA' },
        secondary: { main: '#0F766E', dark: '#115E59', light: '#14B8A6' },
        success: { main: '#16A34A' },
        warning: { main: '#d97706' },
        error: { main: '#DC2626' },
        info: { main: '#0284C7' },
        background: { default: '#F8FAFC', paper: '#FFFFFF' },
        text: { primary: '#0F172A', secondary: '#64748B', muted: '#94A3B8' },
        divider: '#E2E8F0',
        action: {
            hover: '#F1F5F9',
            selected: alpha('#2563EB', 0.08),
            focus: alpha('#2563EB', 0.18),
        },
        inventory: {
            softSurface: '#F1F5F9',
        },
    };

    const dark = {
        primary: { main: '#60A5FA', dark: '#3B82F6', light: '#93C5FD' },
        secondary: { main: '#2DD4BF', dark: '#14B8A6', light: '#5EEAD4' },
        success: { main: '#22C55E' },
        warning: { main: '#F59E0B' },
        error: { main: '#F87171' },
        info: { main: '#38BDF8' },
        background: { default: '#0f172a', paper: '#111827' },
        text: { primary: '#E5E7EB', secondary: '#94A3B8', muted: '#64748B' },
        divider: '#334155',
        action: {
            hover: alpha('#F1F5F9', 0.08),
            selected: alpha('#60A5FA', 0.18),
            focus: alpha('#60A5FA', 0.28),
        },
        inventory: {
            softSurface: '#1E293B',
        },
    };

    return mode === 'dark' ? dark : light;
}

export function createAppTheme(mode = 'light') {
    const palette = getPalette(mode);

    return createTheme({
        palette: {
            mode,
            ...palette,
        },
        shape: {
            borderRadius: 14,
        },
        spacing: 8,
        typography: baseTypography,
        shadows: [
            'none',
            '0 1px 2px rgba(15, 23, 42, 0.05)',
            '0 10px 26px rgba(15, 23, 42, 0.06)',
            ...Array(22).fill('0 14px 36px rgba(15, 23, 42, 0.06)'),
        ],
        components: {
            MuiCssBaseline: {
                styleOverrides: {
                    body: {
                        backgroundImage:
                            mode === 'dark'
                                ? 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0))'
                                : 'linear-gradient(180deg, rgba(255,255,255,0.7), rgba(255,255,255,0))',
                    },
                },
            },
            MuiButton: {
                defaultProps: {
                    disableElevation: true,
                    variant: 'contained',
                },
                styleOverrides: {
                    root: {
                        borderRadius: 11,
                        minHeight: 42,
                        paddingInline: 18,
                    },
                    containedPrimary: {
                        boxShadow:
                            mode === 'dark'
                                ? '0 10px 24px rgba(96,165,250,0.22)'
                                : '0 10px 24px rgba(37,99,235,0.16)',
                        '&:hover': {
                            backgroundColor: palette.primary.dark,
                        },
                    },
                    outlined: {
                        borderColor: palette.divider,
                    },
                },
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: 'none',
                        borderRadius: 16,
                        borderColor: palette.divider,
                    },
                },
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        borderRadius: 16,
                        boxShadow:
                            mode === 'dark'
                                ? '0 1px 0 rgba(255,255,255,0.04)'
                                : '0 12px 28px rgba(15, 23, 42, 0.05)',
                    },
                },
            },
            MuiTextField: {
                defaultProps: {
                    fullWidth: true,
                    size: 'small',
                },
            },
            MuiFormControl: {
                defaultProps: {
                    fullWidth: true,
                    size: 'small',
                },
            },
            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        borderRadius: 10,
                        backgroundColor:
                            mode === 'dark'
                                ? alpha('#0f172a', 0.82)
                                : alpha('#ffffff', 0.98),
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: palette.primary.main,
                            borderWidth: 1,
                        },
                    },
                },
            },
            MuiInputBase: {
                styleOverrides: {
                    root: {
                        '&.Mui-focused': {
                            boxShadow: `0 0 0 4px ${palette.action.focus}`,
                        },
                    },
                },
            },
            MuiDrawer: {
                styleOverrides: {
                    paper: {
                        borderRight: `1px solid ${palette.divider}`,
                        backgroundImage:
                            mode === 'dark'
                                ? 'linear-gradient(180deg, rgba(17,24,39,0.98), rgba(15,23,42,0.98))'
                                : 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,250,252,0.98))',
                    },
                },
            },
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        boxShadow: 'none',
                        borderBottom: `1px solid ${palette.divider}`,
                        backgroundImage:
                            mode === 'dark'
                                ? 'linear-gradient(180deg, rgba(17,24,39,0.96), rgba(17,24,39,0.92))'
                                : 'linear-gradient(180deg, rgba(255,255,255,0.94), rgba(248,250,252,0.9))',
                    },
                },
            },
            MuiChip: {
                styleOverrides: {
                    root: {
                        fontWeight: 600,
                        borderRadius: 999,
                    },
                },
            },
            MuiTabs: {
                styleOverrides: {
                    indicator: {
                        backgroundColor: palette.primary.main,
                    },
                },
            },
            MuiTab: {
                styleOverrides: {
                    root: {
                        textTransform: 'none',
                        '&.Mui-selected': {
                            color: palette.primary.main,
                        },
                    },
                },
            },
            MuiTableCell: {
                styleOverrides: {
                    head: {
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: palette.text.secondary,
                        textTransform: 'none',
                        letterSpacing: '0',
                    },
                },
            },
            MuiAlert: {
                styleOverrides: {
                    root: {
                        borderRadius: 12,
                    },
                    standardSuccess: {
                        backgroundColor: alpha(palette.success.main, mode === 'dark' ? 0.18 : 0.08),
                        color: palette.text.primary,
                    },
                    standardWarning: {
                        backgroundColor: alpha(palette.warning.main, mode === 'dark' ? 0.18 : 0.08),
                        color: palette.text.primary,
                    },
                    standardError: {
                        backgroundColor: alpha(palette.error.main, mode === 'dark' ? 0.18 : 0.08),
                        color: palette.text.primary,
                    },
                    standardInfo: {
                        backgroundColor: alpha(palette.info.main, mode === 'dark' ? 0.18 : 0.08),
                        color: palette.text.primary,
                    },
                },
            },
            MuiDialog: {
                styleOverrides: {
                    paper: {
                        borderRadius: 18,
                    },
                },
            },
            MuiListItemButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 10,
                        marginBottom: 4,
                        paddingTop: 8,
                        paddingBottom: 8,
                        '&.Mui-selected': {
                            backgroundColor: palette.action.selected,
                        },
                        '&.Mui-selected:hover': {
                            backgroundColor: alpha(palette.primary.main, mode === 'dark' ? 0.24 : 0.12),
                        },
                    },
                },
            },
        },
    });
}
