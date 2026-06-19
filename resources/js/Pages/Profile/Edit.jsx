import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Paper, Stack, Typography } from '@mui/material';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header={
                <Typography variant="h3">Profile</Typography>
            }
        >
            <Head title="Profile" />

            <Stack spacing={3} sx={{ py: 3 }}>
                    <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 } }}>
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-xl"
                        />
                    </Paper>

                    <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 } }}>
                        <UpdatePasswordForm className="max-w-xl" />
                    </Paper>

                    <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 } }}>
                        <DeleteUserForm className="max-w-xl" />
                    </Paper>
            </Stack>
        </AuthenticatedLayout>
    );
}
