import { Link } from '@inertiajs/react';
import { Button, Stack } from '@mui/material';

export default function Pagination({ links = [] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {links.map((link) => (
                <Button
                    key={`${link.label}-${link.url}`}
                    component={Link}
                    href={link.url ?? '#'}
                    disabled={!link.url}
                    variant={link.active ? 'contained' : 'outlined'}
                    color={link.active ? 'primary' : 'inherit'}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </Stack>
    );
}
