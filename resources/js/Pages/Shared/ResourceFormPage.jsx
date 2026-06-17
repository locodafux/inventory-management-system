import FormField from '@/Components/App/FormField';
import PageHeader from '@/Components/App/PageHeader';
import PrimaryButton from '@/Components/PrimaryButton';
import AppLayout from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';

export default function ResourceFormPage({
    title,
    description,
    fields,
    initialValues,
    submitLabel,
    submitMethod,
    submitUrl,
    confirmWhen,
}) {
    const { data, setData, post, put, processing, errors } = useForm(initialValues);

    function submit(event) {
        event.preventDefault();

        if (confirmWhen) {
            const message = confirmWhen(data);

            if (message && !window.confirm(message)) {
                return;
            }
        }

        if (submitMethod === 'put') {
            put(submitUrl);
            return;
        }

        post(submitUrl);
    }

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader title={title} description={description} />

                <form onSubmit={submit} className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/75 p-6 shadow-sm">
                    <div className="grid gap-5 md:grid-cols-2">
                        {fields.map((field) => (
                            <FormField
                                key={field.name}
                                field={field}
                                data={data}
                                setData={setData}
                                errors={errors}
                            />
                        ))}
                    </div>

                    <PrimaryButton disabled={processing} className="rounded-lg border border-blue-500 bg-blue-500 text-white hover:bg-blue-400 focus:bg-blue-400 active:bg-blue-600">
                        {processing ? 'Saving...' : submitLabel}
                    </PrimaryButton>
                </form>
            </div>
        </AppLayout>
    );
}
