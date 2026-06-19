import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import TextField from '@mui/material/TextField';

export default forwardRef(function TextInput(
    { type = 'text', className = '', isFocused = false, ...props },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <TextField
            {...props}
            type={type}
            className={className}
            variant="outlined"
            ref={localRef}
        />
    );
});
