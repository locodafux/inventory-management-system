import EmptyState from '@/Components/App/EmptyState';
import Pagination from '@/Components/App/Pagination';
import {
    Box,
    Chip,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';

export default function DataTable({
    columns,
    rows,
    links,
    emptyTitle = 'Nothing to show yet',
    emptyDescription = 'Records will appear here once data is available.',
}) {
    const data = rows?.data ?? rows ?? [];

    if (!data.length) {
        return (
            <EmptyState
                title={emptyTitle}
                description={emptyDescription}
            />
        );
    }

    return (
        <Box sx={{ display: 'grid', gap: 2 }}>
            <Paper
                variant="outlined"
                sx={{
                    overflow: 'hidden',
                    borderRadius: 2,
                    bgcolor: 'background.paper',
                }}
            >
                <TableContainer>
                    <Table
                        size="small"
                        sx={{
                            minWidth: 720,
                            '& tbody tr:last-child td': { borderBottom: 0 },
                        }}
                    >
                        <TableHead>
                            <TableRow sx={{ bgcolor: 'action.hover' }}>
                                {columns.map((column) => (
                                    <TableCell
                                        key={column.key}
                                        sx={{ py: 1.75, whiteSpace: 'nowrap' }}
                                    >
                                        {column.label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data.map((row) => (
                                <TableRow
                                    key={row.id}
                                    hover
                                    sx={{
                                        '& td': { py: 1.5, verticalAlign: 'top' },
                                        '&:hover td': { bgcolor: (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.1 : 0.04) },
                                    }}
                                >
                                    {columns.map((column) => (
                                        <TableCell
                                            key={column.key}
                                            sx={{ color: 'text.primary' }}
                                        >
                                            {column.render ? column.render(row) : row[column.key]}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                {rows?.total ? (
                    <Box sx={{ borderTop: 1, borderColor: 'divider', px: 2.5, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                        <Chip
                            size="small"
                            variant="outlined"
                            label={`${rows.total} total records`}
                            sx={{ bgcolor: 'background.paper' }}
                        />
                        <Chip
                            size="small"
                            label={`Page ${rows.current_page ?? 1} of ${rows.last_page ?? 1}`}
                            sx={{ bgcolor: 'action.hover', color: 'text.secondary' }}
                        />
                    </Box>
                ) : null}
            </Paper>
            <Pagination links={links ?? rows?.links} />
        </Box>
    );
}
