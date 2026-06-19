import { Link } from '@inertiajs/react';
import { Box, Button, Stack, Typography } from '@mui/material';

export default function PageHeader({
    title,
    description,
    actionHref,
    actionLabel,
}) {
    return (
        <Stack
            direction={{ xs: 'column', lg: 'row' }}
            spacing={4}
            sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', lg: 'flex-start' } }}
        >
            <Box sx={{ maxWidth: 760 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    Operations workspace
                </Typography>
                <Typography variant="h1">
                    {title}
                </Typography>
                {description ? (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 680 }}>
                        {description}
                    </Typography>
                ) : null}
            </Box>

            {actionHref && actionLabel ? (
                <Box sx={{ pt: { lg: 0.5 } }}>
                    <Button component={Link} href={actionHref} sx={{ minWidth: 160 }}>
                        {actionLabel}
                    </Button>
                </Box>
            ) : null}
        </Stack>
    );
}
