import { alpha } from '@mui/material/styles';
import { Box, Card, CardContent, Typography } from '@mui/material';

export default function StatCard({ label, value, tone = 'default' }) {
    const accents = {
        default: { stripe: 'primary.main', tint: 'transparent' },
        alert: { stripe: 'warning.main', tint: 'warning.main' },
        danger: { stripe: 'error.main', tint: 'error.main' },
    };
    const accent = accents[tone] ?? accents.default;

    return (
        <Card
            variant="outlined"
            sx={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 2.5,
                bgcolor: 'background.paper',
            }}
        >
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        accent.tint === 'transparent'
                            ? 'transparent'
                            : (theme) => `linear-gradient(135deg, ${alpha(theme.palette[tone === 'alert' ? 'warning' : 'error'].main, theme.palette.mode === 'dark' ? 0.12 : 0.08)}, transparent 56%)`,
                    pointerEvents: 'none',
                }}
            />
            <Box sx={{ position: 'absolute', insetInlineStart: 0, top: 0, bottom: 0, width: 4, bgcolor: accent.stripe }} />
            <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
                <Typography variant="body2" color="text.secondary">
                    {label}
                </Typography>
                <Typography variant="h2" sx={{ mt: 2 }}>
                    {value}
                </Typography>
            </CardContent>
        </Card>
    );
}
