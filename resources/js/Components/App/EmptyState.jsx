import { Box, Paper, Stack, Typography } from '@mui/material';

export default function EmptyState({ title, description }) {
    return (
        <Paper
            variant="outlined"
            sx={{
                borderStyle: 'dashed',
                px: 3,
                py: 8,
                bgcolor: 'background.paper',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'linear-gradient(135deg, rgba(37,99,235,0.04), transparent 45%)',
                    pointerEvents: 'none',
                }}
            />
            <Stack spacing={1} alignItems="center" textAlign="center">
                <Typography variant="body2" color="text.secondary">
                    No data yet
                </Typography>
                <Typography variant="h3">{title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 680 }}>
                    {description}
                </Typography>
            </Stack>
        </Paper>
    );
}
