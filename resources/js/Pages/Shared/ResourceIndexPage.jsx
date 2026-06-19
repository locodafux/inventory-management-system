import DataTable from '@/Components/App/DataTable';
import PageHeader from '@/Components/App/PageHeader';
import SelectInput from '@/Components/SelectInput';
import TextInput from '@/Components/TextInput';
import AppLayout from '@/Layouts/AppLayout';
import { router } from '@inertiajs/react';
import { alpha } from '@mui/material/styles';
import { Grid, Paper, Stack, Typography } from '@mui/material';

export default function ResourceIndexPage({
    title,
    description,
    createHref,
    createLabel,
    filters = {},
    filterFields = [],
    columns,
    rows,
    emptyTitle,
    emptyDescription,
}) {
    function updateFilter(name, value) {
        router.get(
            window.location.pathname,
            { ...filters, [name]: value },
            { preserveState: true, replace: true },
        );
    }

    return (
        <AppLayout>
            <Stack spacing={3}>
                <PageHeader
                    title={title}
                    description={description}
                    actionHref={createHref}
                    actionLabel={createLabel}
                />

                {filterFields.length ? (
                    <Paper
                        variant="outlined"
                        sx={{
                            p: { xs: 2, sm: 2 },
                            bgcolor: (theme) =>
                                theme.palette.mode === 'dark'
                                    ? alpha(theme.palette.background.paper, 0.92)
                                    : theme.palette.background.paper,
                            borderRadius: 2,
                        }}
                    >
                        <Stack spacing={2}>
                            <Grid container spacing={2}>
                                {filterFields.map((field) => (
                                    <Grid key={field.name} size={{ xs: 12, md: 6, xl: 3 }}>
                                        <label>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                                                {field.label}
                                            </Typography>
                                            {field.type === 'select' ? (
                                                <SelectInput
                                                    value={filters[field.name] ?? ''}
                                                    onChange={(event) => updateFilter(field.name, event.target.value)}
                                                >
                                                    <option value="">All</option>
                                                    {field.options.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </SelectInput>
                                            ) : (
                                                <TextInput
                                                    type={field.type ?? 'text'}
                                                    value={filters[field.name] ?? ''}
                                                    onChange={(event) => updateFilter(field.name, event.target.value)}
                                                />
                                            )}
                                        </label>
                                    </Grid>
                                ))}
                            </Grid>
                        </Stack>
                    </Paper>
                ) : null}

                <DataTable
                    columns={columns}
                    rows={rows}
                    emptyTitle={emptyTitle}
                    emptyDescription={emptyDescription}
                />
            </Stack>
        </AppLayout>
    );
}
