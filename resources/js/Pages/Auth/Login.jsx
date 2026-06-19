import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Alert, FormControlLabel, Stack, Typography, Link as MuiLink } from '@mui/material';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout
            title="Sign in to Inventory Management System"
            subtitle="Manage products, stock, suppliers, customers, and warehouse operations from one workspace."
            cardTitle="Welcome back"
            cardSubtitle="Use your work account to continue."
            footer={null}
        >
            <Head title="Log in" />

            {status && (
                <Alert severity="success" sx={{ mb: 3 }}>
                    {status}
                </Alert>
            )}

            <Stack component="form" onSubmit={submit} spacing={3}>
                <div>
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-2 block w-full"
                        autoComplete="username"
                        placeholder="name@company.com"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-2 block w-full"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1.5}
                    sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}
                >
                    <FormControlLabel
                        control={
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        }
                        label="Remember me"
                    />

                    {canResetPassword && (
                        <MuiLink component={Link} href={route('password.request')} underline="hover">
                            Forgot password?
                        </MuiLink>
                    )}
                </Stack>

                <PrimaryButton fullWidth disabled={processing}>
                    {processing ? 'Signing In...' : 'Sign In'}
                </PrimaryButton>

                <Typography variant="body2" color="text.secondary">
                    Registration is managed by your administrator.
                </Typography>
            </Stack>
        </GuestLayout>
    );
}
