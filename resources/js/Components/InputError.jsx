import FormHelperText from '@mui/material/FormHelperText';

export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <FormHelperText
            {...props}
            error
            className={className}
            sx={{ mt: 1, mx: 0 }}
        >
            {message}
        </FormHelperText>
    ) : null;
}
