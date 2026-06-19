import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';
import { Stack, Typography } from '@mui/material';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout
            title="Confirm your identity before continuing."
            subtitle="This extra step protects sensitive areas of the inventory system."
            cardTitle="Confirm password"
            cardSubtitle="Enter your password to continue."
            showBenefits={false}
        >
            <Head title="Confirm Password" />

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                This is a secure area of the application. Please confirm your
                password before continuing.
            </Typography>

            <Stack component="form" onSubmit={submit} spacing={3}>
                <div>
                    <InputLabel htmlFor="password" value="Password" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-2 block w-full"
                        placeholder="Enter your password"
                        isFocused={true}
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <PrimaryButton disabled={processing}>
                        Confirm
                    </PrimaryButton>
                </div>
            </Stack>
        </GuestLayout>
    );
}
