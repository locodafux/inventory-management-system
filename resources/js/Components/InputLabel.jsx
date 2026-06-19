import FormLabel from '@mui/material/FormLabel';

export default function InputLabel({
    value,
    className = '',
    children,
    ...props
}) {
    return (
        <FormLabel
            {...props}
            className={className}
            sx={{
                display: 'block',
                mb: 1,
                color: 'text.primary',
                fontSize: '0.875rem',
                fontWeight: 500,
            }}
        >
            {value ? value : children}
        </FormLabel>
    );
}
