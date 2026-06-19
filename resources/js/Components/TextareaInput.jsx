import { forwardRef } from 'react';
import TextField from '@mui/material/TextField';

export default forwardRef(function TextareaInput(
    { className = '', ...props },
    ref,
) {
    return (
        <TextField
            {...props}
            ref={ref}
            className={className}
            multiline
            minRows={4}
        />
    );
});
