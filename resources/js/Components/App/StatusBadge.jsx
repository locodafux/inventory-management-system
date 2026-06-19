import Chip from '@mui/material/Chip';
import { alpha } from '@mui/material/styles';

export default function StatusBadge({ status }) {
    const normalized = String(status ?? '').toLowerCase();
    const label = String(status ?? '')
        .replaceAll('_', ' ')
        .replace(/\b\w/g, (character) => character.toUpperCase());

    const tones = {
        active: 'success',
        approved: 'success',
        completed: 'success',
        posted: 'info',
        transfer: 'info',
        in_stock: 'success',
        inactive: 'default',
        pending: 'warning',
        draft: 'warning',
        low_stock: 'warning',
        decrease: 'warning',
        adjustment: 'warning',
        cancelled: 'error',
        rejected: 'error',
        discontinued: 'error',
        out_of_stock: 'error',
        increase: 'accent',
    };
    const tone = tones[normalized] ?? 'default';

    const toneStyles = {
        default: { color: 'text.secondary' },
        success: { paletteKey: 'success' },
        warning: { paletteKey: 'warning' },
        error: { paletteKey: 'error' },
        info: { paletteKey: 'info' },
        accent: { paletteKey: 'secondary' },
    };
    const style = toneStyles[tone];

    return (
        <Chip
            label={label}
            size="small"
            variant="filled"
            sx={{
                fontWeight: 600,
                borderRadius: 999,
                ...(style?.paletteKey
                    ? {
                        color: `${style.paletteKey}.main`,
                        bgcolor: (theme) =>
                            alpha(
                                theme.palette[style.paletteKey].main,
                                theme.palette.mode === 'dark' ? 0.18 : 0.12,
                            ),
                        border: (theme) => `1px solid ${alpha(theme.palette[style.paletteKey].main, theme.palette.mode === 'dark' ? 0.3 : 0.18)}`,
                    }
                    : {
                        color: 'text.secondary',
                        bgcolor: 'action.hover',
                        border: (theme) => `1px solid ${theme.palette.divider}`,
                    }),
            }}
        />
    );
}
