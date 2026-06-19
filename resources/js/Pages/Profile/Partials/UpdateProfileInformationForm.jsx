import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Link, useForm, usePage } from '@inertiajs/react';
import { Alert, Link as MuiLink, Stack, Typography } from '@mui/material';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();

        patch(route('profile.update'));
    };

    return (
        <Stack spacing={3} className={className}>
            <header>
                <Typography variant="h3">
                    Profile Information
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Update your account's profile information and email address.
                </Typography>
            </header>

            <Stack component="form" onSubmit={submit} spacing={3}>
                <div>
                    <InputLabel htmlFor="name" value="Name" />

                    <TextInput
                        id="name"
                        className="mt-1 block w-full"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        isFocused
                        autoComplete="name"
                    />

                    <InputError className="mt-2" message={errors.name} />
                </div>

                <div>
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        className="mt-1 block w-full"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />

                    <InputError className="mt-2" message={errors.email} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <Stack spacing={1.5}>
                        <Typography variant="body2">
                            Your email address is unverified.
                            <MuiLink
                                component={Link}
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                underline="hover"
                                sx={{ ml: 0.75 }}
                            >
                                Click here to re-send the verification email.
                            </MuiLink>
                        </Typography>

                        {status === 'verification-link-sent' && (
                            <Alert severity="success">
                                A new verification link has been sent to your
                                email address.
                            </Alert>
                        )}
                    </Stack>
                )}

                <Stack direction="row" spacing={2} alignItems="center">
                    <PrimaryButton disabled={processing}>Save</PrimaryButton>

                    {recentlySuccessful ? (
                        <Typography variant="body2" color="text.secondary">
                            Saved.
                        </Typography>
                    ) : null}
                </Stack>
            </Stack>
        </Stack>
    );
}
