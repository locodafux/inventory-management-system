import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';

export default function Modal({
    children,
    show = false,
    maxWidth = '2xl',
    closeable = true,
    onClose = () => {},
}) {
    const close = () => {
        if (closeable) {
            onClose();
        }
    };

    const maxWidthClass = {
        sm: 'sm',
        md: 'md',
        lg: 'lg',
        xl: 'xl',
        '2xl': 'xl',
    }[maxWidth];

    return (
        <Dialog open={show} onClose={close} fullWidth maxWidth={maxWidthClass}>
            <DialogContent sx={{ p: 0 }}>{children}</DialogContent>
        </Dialog>
    );
}
