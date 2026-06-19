import MuiCheckbox from '@mui/material/Checkbox';

export default function Checkbox({ className = '', ...props }) {
    return (
        <MuiCheckbox
            {...props}
            className={className}
            size="small"
        />
    );
}
