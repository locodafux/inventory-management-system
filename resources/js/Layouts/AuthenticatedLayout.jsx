import AppLayout from '@/Layouts/AppLayout';
import { Divider, Stack } from '@mui/material';

export default function AuthenticatedLayout({ header, children }) {
    return (
        <AppLayout>
            <Stack spacing={3}>
                {header ? (
                    <div>
                        {header}
                        <Divider sx={{ mt: 2 }} />
                    </div>
                ) : null}
                {children}
            </Stack>
        </AppLayout>
    );
}
