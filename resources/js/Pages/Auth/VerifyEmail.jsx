import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Alert, Link as MuiLink, Stack, Typography } from '@mui/material';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <GuestLayout
            title="Verify your email to activate your workspace."
            subtitle="Email verification keeps your inventory account secure and ready for team access."
            cardTitle="Verify email"
            cardSubtitle="Check your inbox and confirm your address to continue."
            showBenefits={false}
        >
            <Head title="Email Verification" />

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Thanks for signing up! Before getting started, could you verify
                your email address by clicking on the link we just emailed to
                you? If you didn't receive the email, we will gladly send you
                another.
            </Typography>

            {status === 'verification-link-sent' && (
                <Alert severity="success" sx={{ mb: 3 }}>
                    A new verification link has been sent to the email address
                    you provided during registration.
                </Alert>
            )}

            <Stack
                component="form"
                onSubmit={submit}
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ justifyContent: 'space-between', alignItems: { xs: 'stretch', sm: 'center' } }}
            >
                <PrimaryButton disabled={processing}>
                        Resend Verification Email
                </PrimaryButton>

                <MuiLink
                    component={Link}
                        href={route('logout')}
                        method="post"
                        as="button"
                    underline="hover"
                    >
                        Log Out
                </MuiLink>
            </Stack>
        </GuestLayout>
    );
}
