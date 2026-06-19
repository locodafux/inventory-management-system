import DataTable from '@/Components/App/DataTable';
import PageHeader from '@/Components/App/PageHeader';
import AppLayout from '@/Layouts/AppLayout';
import { Grid, Paper, Stack, Typography } from '@mui/material';

export default function ResourceShowPage({
    title,
    description,
    fields = [],
    relatedTitle,
    relatedColumns,
    relatedRows,
}) {
    return (
        <AppLayout>
            <Stack spacing={3}>
                <PageHeader title={title} description={description} />

                <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
                    <Grid container spacing={2}>
                    {fields.map((field) => (
                        <Grid key={field.label} size={{ xs: 12, md: 6, xl: 4 }}>
                            <Paper variant="outlined" sx={{ p: 2, height: '100%', bgcolor: 'action.hover' }}>
                                <Typography variant="body2" color="text.secondary">
                                {field.label}
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 1.25 }}>
                                    {field.value}
                                </Typography>
                            </Paper>
                        </Grid>
                    ))}
                    </Grid>
                </Paper>

                {relatedColumns ? (
                    <Stack spacing={2}>
                        <Typography variant="h3">
                            {relatedTitle}
                        </Typography>
                        <DataTable columns={relatedColumns} rows={relatedRows} />
                    </Stack>
                ) : null}
            </Stack>
        </AppLayout>
    );
}
