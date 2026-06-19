import { themes } from '@/lib/theme';
import { useTheme } from '@/Providers/ThemeProvider';
import AutoModeOutlinedIcon from '@mui/icons-material/AutoModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import { ToggleButton, ToggleButtonGroup, Tooltip } from '@mui/material';

const options = [
    { value: themes.light, label: 'Light', icon: <LightModeOutlinedIcon fontSize="small" /> },
    { value: themes.dark, label: 'Dark', icon: <DarkModeOutlinedIcon fontSize="small" /> },
    { value: themes.system, label: 'System', icon: <AutoModeOutlinedIcon fontSize="small" /> },
];

export default function ThemeToggle({ className = '' }) {
    const { theme, setTheme } = useTheme();

    return (
        <ToggleButtonGroup
            size="small"
            exclusive
            value={theme}
            onChange={(_, value) => value && setTheme(value)}
            className={className}
            aria-label="Theme selection"
            sx={{
                bgcolor: 'transparent',
                border: 0,
                borderRadius: 1.5,
                '& .MuiToggleButton-root': {
                    border: 0,
                    minWidth: 38,
                    px: 0.6,
                    py: 0.4,
                    color: 'text.secondary',
                    borderRadius: 1.25,
                    '&.Mui-selected': {
                        bgcolor: 'action.hover',
                        color: 'primary.main',
                    },
                },
            }}
        >
            {options.map((option) => {
                return (
                    <Tooltip key={option.value} title={option.label}>
                        <ToggleButton value={option.value} aria-label={`Switch to ${option.label.toLowerCase()} theme`}>
                            {option.icon}
                        </ToggleButton>
                    </Tooltip>
                );
            })}
        </ToggleButtonGroup>
    );
}
