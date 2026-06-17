import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';

export default function FormField({ field, data, setData, errors }) {
    const value = data[field.name] ?? (field.multiple ? [] : '');

    const baseClassName =
        'mt-1 block w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-100 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';

    return (
        <div>
            <InputLabel
                htmlFor={field.name}
                value={field.label}
                className="text-sm font-medium text-slate-300"
            />

            {field.type === 'textarea' ? (
                <textarea
                    id={field.name}
                    value={value}
                    onChange={(event) => setData(field.name, event.target.value)}
                    className={`${baseClassName} min-h-28`}
                />
            ) : null}

            {field.type === 'select' ? (
                <select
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
                    className={baseClassName}
                >
                    {!field.multiple ? <option value="">Select an option</option> : null}
                    {(field.options ?? []).map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : null}

            {field.type === 'checkbox' ? (
                <label className="mt-3 flex items-center gap-3 text-sm text-slate-300">
                    <input
                        id={field.name}
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(event) => setData(field.name, event.target.checked)}
                        className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-500 focus:ring-blue-500"
                    />
                    {field.helpText}
                </label>
            ) : null}

            {!['textarea', 'select', 'checkbox'].includes(field.type) ? (
                <TextInput
                    id={field.name}
                    type={field.type ?? 'text'}
                    value={value}
                    onChange={(event) => setData(field.name, event.target.value)}
                    className={baseClassName}
                />
            ) : null}

            {field.helpText && field.type !== 'checkbox' ? (
                <p className="mt-2 text-xs text-slate-500">{field.helpText}</p>
            ) : null}

            <InputError className="mt-2" message={errors[field.name]} />
        </div>
    );
}
