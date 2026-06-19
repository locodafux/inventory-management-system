import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import SelectInput from '@/Components/SelectInput';
import TextareaInput from '@/Components/TextareaInput';
import TextInput from '@/Components/TextInput';
import { Box, FormControlLabel, Typography } from '@mui/material';
import Checkbox from '@/Components/Checkbox';

export default function FormField({ field, data, setData, errors }) {
    const value = data[field.name] ?? (field.multiple ? [] : '');

    return (
        <Box>
            <InputLabel
                htmlFor={field.name}
                value={field.label}
            />

            {field.type === 'textarea' ? (
                <TextareaInput
                    id={field.name}
                    value={value}
                    onChange={(event) => setData(field.name, event.target.value)}
                    className="mt-1"
                />
            ) : null}

            {field.type === 'select' ? (
                <SelectInput
                    id={field.name}
                    value={value}
                    multiple={field.multiple}
                    onChange={(event) =>
                        setData(
                            field.name,
                            field.multiple
                                ? Array.from(event.target.selectedOptions, (option) => Number(option.value))
                                : event.target.value,
                        )
                    }
                    className="mt-1"
                >
                    {!field.multiple ? <option value="">Select an option</option> : null}
                    {(field.options ?? []).map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </SelectInput>
            ) : null}

            {field.type === 'checkbox' ? (
                <FormControlLabel
                    sx={{ mt: 1 }}
                    control={
                        <Checkbox
                        id={field.name}
                            checked={Boolean(value)}
                            onChange={(event) => setData(field.name, event.target.checked)}
                        />
                    }
                    label={field.helpText}
                />
            ) : null}

            {!['textarea', 'select', 'checkbox'].includes(field.type) ? (
                <TextInput
                    id={field.name}
                    type={field.type ?? 'text'}
                    value={value}
                    onChange={(event) => setData(field.name, event.target.value)}
                    className="mt-1"
                />
            ) : null}

            {field.helpText && field.type !== 'checkbox' ? (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    {field.helpText}
                </Typography>
            ) : null}

            <InputError className="mt-2" message={errors[field.name]} />
        </Box>
    );
}
