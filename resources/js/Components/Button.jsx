import MuiButton from '@mui/material/Button';

const variants = {
    primary: { variant: 'contained', color: 'primary' },
    secondary: { variant: 'outlined', color: 'inherit' },
    danger: { variant: 'contained', color: 'error' },
};

export default function Button({
    type = 'button',
    variant = 'primary',
    className = '',
    disabled = false,
    children,
    ...props
}) {
    const config = variants[variant] ?? variants.primary;

    return (
        <MuiButton
            {...props}
            type={type}
            disabled={disabled}
            variant={config.variant}
            color={config.color}
            className={className}
        >
            {children}
        </MuiButton>
    );
}
