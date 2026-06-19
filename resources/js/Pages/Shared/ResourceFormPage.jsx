import FormField from '@/Components/App/FormField';
import PageHeader from '@/Components/App/PageHeader';
import PrimaryButton from '@/Components/PrimaryButton';
import AppLayout from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { Grid, Paper, Stack, Typography } from '@mui/material';

export default function ResourceFormPage({
    title,
    description,
    fields,
    initialValues,
    submitLabel,
    submitMethod,
    submitUrl,
    confirmWhen,
}) {
    const { data, setData, post, put, processing, errors } = useForm(initialValues);

    function submit(event) {
        event.preventDefault();

        if (confirmWhen) {
            const message = confirmWhen(data);

            if (message && !window.confirm(message)) {
                return;
            }
        }

        if (submitMethod === 'put') {
            put(submitUrl);
            return;
        }

        post(submitUrl);
    }

    return (
        <AppLayout>
            <Stack spacing={3}>
                <PageHeader title={title} description={description} />

                <Paper component="form" onSubmit={submit} variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
                    <Stack spacing={3}>
                        <div>
                            <Typography variant="h3">Details</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                Enter the required information and review it before saving.
                            </Typography>
                        </div>

                        <Grid container spacing={2.5}>
                            {fields.map((field) => (
                                <Grid key={field.name} size={{ xs: 12, md: 6 }}>
                                    <FormField
                                        field={field}
                                        data={data}
                                        setData={setData}
                                        errors={errors}
                                    />
                                </Grid>
                            ))}
                        </Grid>

                        <Stack direction="row" justifyContent="flex-end">
                            <PrimaryButton disabled={processing}>
                                {processing ? 'Saving...' : submitLabel}
                            </PrimaryButton>
                        </Stack>
                    </Stack>
                </Paper>
            </Stack>
        </AppLayout>
    );
}
