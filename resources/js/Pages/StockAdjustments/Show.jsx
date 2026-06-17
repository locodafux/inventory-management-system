import ResourceShowPage from '@/Pages/Shared/ResourceShowPage';
import StatusBadge from '@/Components/App/StatusBadge';

export default function StockAdjustmentsShow({ adjustment }) {
    return (
        <ResourceShowPage
            title={adjustment.number}
            description="Stock adjustment audit and posting details."
            fields={[
                { label: 'Warehouse', value: adjustment.warehouse?.name ?? '—' },
                { label: 'Product', value: adjustment.product?.name ?? '—' },
                { label: 'Type', value: <StatusBadge status={adjustment.type} /> },
                { label: 'Status', value: <StatusBadge status={adjustment.status} /> },
                { label: 'Quantity', value: adjustment.quantity },
                { label: 'Reason', value: adjustment.reason },
                { label: 'Notes', value: adjustment.notes ?? '—' },
            ]}
        />
    );
}
