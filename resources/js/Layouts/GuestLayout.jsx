import ApplicationLogo from '@/Components/ApplicationLogo';
import ThemeToggle from '@/Components/ThemeToggle';
import { Link } from '@inertiajs/react';
import {
    Box,
    Card,
    CardContent,
    Divider,
    Paper,
    Stack,
    Typography,
} from '@mui/material';

const defaultBenefits = [
    'Track stock levels in real time',
    'Manage suppliers and customers',
    'Monitor warehouse movements',
];

export default function GuestLayout({
    children,
    title = 'Welcome back',
    subtitle = 'Access your inventory workspace.',
    cardTitle,
    cardSubtitle,
    footer,
    showBenefits = true,
}) {
    return (
        <Box sx={{ minHeight: '100vh', px: { xs: 2, sm: 3, lg: 4 }, py: 3 }}>
            <Box sx={{ mx: 'auto', mb: 2, display: 'flex', maxWidth: 1200, justifyContent: 'flex-end' }}>
                <ThemeToggle />
            </Box>

            <Paper sx={{ mx: 'auto', maxWidth: 1200, overflow: 'hidden', borderRadius: 2 }}>
                <Box
                    sx={{
                        display: 'grid',
                        minHeight: { lg: 'calc(100vh - 88px)' },
                        gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.25fr) minmax(380px, 0.9fr)' },
                    }}
                >
                    <Box>
                        <Box
                            sx={{
                                height: '100%',
                                p: { xs: 4, sm: 5, lg: 6 },
                                backgroundImage: (theme) =>
                                    theme.palette.mode === 'dark'
                                        ? 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0))'
                                        : 'linear-gradient(180deg, rgba(255,255,255,0.72), rgba(255,255,255,0))',
                            }}
                        >
                            <Stack spacing={6} sx={{ height: '100%', justifyContent: 'space-between' }}>
                                <Box>
                                    <Link href="/" className="inline-flex items-center gap-4">
                                        <ApplicationLogo className="h-12 w-12" />
                                        <Box>
                                            <Typography variant="body2" sx={{ color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.14em', mb: 1 }}>
                                                Inventory Management System
                                            </Typography>
                                            <Typography variant="h3" sx={{ fontFamily: 'inherit' }}>
                                                Operations workspace
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                                                Operations workspace
                                            </Typography>
                                        </Box>
                                    </Link>

                                    <Box sx={{ mt: { xs: 6, lg: 10 }, maxWidth: 620 }}>
                                        <Typography variant="body2" sx={{ color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: '0.72rem', mb: 1.5 }}>
                                            Real-time inventory operations
                                        </Typography>
                                        <Typography variant="h1">{title}</Typography>
                                        <Typography variant="body1" color="text.secondary" sx={{ mt: 2.5, maxWidth: 560 }}>
                                            {subtitle}
                                        </Typography>
                                    </Box>
                                </Box>

                                {showBenefits ? (
                                    <Box
                                        sx={{
                                            display: 'grid',
                                            gap: 2,
                                            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))', lg: '1fr' },
                                        }}
                                    >
                                        {defaultBenefits.map((benefit) => (
                                            <Card key={benefit} variant="outlined" sx={{ borderRadius: 2 }}>
                                                <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
                                                    <Box sx={{ mb: 1.5, height: 2, width: 56, bgcolor: 'primary.main' }} />
                                                    <Typography variant="body2">{benefit}</Typography>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </Box>
                                ) : (
                                    <Typography variant="body2" color="text.secondary">
                                        Secure access for your inventory workspace.
                                    </Typography>
                                )}
                            </Stack>
                        </Box>
                    </Box>

                    <Box>
                        <Box sx={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', p: { xs: 3, sm: 5, lg: 6 } }}>
                            <Paper variant="outlined" sx={{ width: '100%', maxWidth: 460, borderRadius: 2 }}>
                                <Box sx={{ p: { xs: 3, sm: 4 } }}>
                                    {cardTitle ? (
                                        <Box sx={{ mb: 4 }}>
                                            <Typography variant="h2">{cardTitle}</Typography>
                                            {cardSubtitle ? (
                                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                                    {cardSubtitle}
                                                </Typography>
                                            ) : null}
                                        </Box>
                                    ) : null}

                                    {children}

                                    {footer ? (
                                        <>
                                            <Divider sx={{ my: 3 }} />
                                            <Typography variant="body2" color="text.secondary">
                                                {footer}
                                            </Typography>
                                        </>
                                    ) : null}
                                </Box>
                            </Paper>
                        </Box>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}
