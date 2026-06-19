import { forwardRef } from 'react';
import { NativeSelect } from '@mui/material';

export default forwardRef(function SelectInput(
    { className = '', children, ...props },
    ref,
) {
    return (
        <NativeSelect
            {...props}
            ref={ref}
            className={className}
            fullWidth
            variant="outlined"
            sx={{
                minHeight: 40,
                border: 1,
                borderColor: 'divider',
                borderRadius: 1.25,
                px: 1.5,
                py: 0.75,
                bgcolor: 'background.paper',
                '&:before, &:after': { display: 'none' },
            }}
        >
            {children}
        </NativeSelect>
    );
});
