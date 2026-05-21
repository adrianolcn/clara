import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useI18n } from '@/i18n';
import type { ExpenseCategoryBreakdown } from '@/types/clara';

type CategoryBarListProps = {
    title: string;
    items: ExpenseCategoryBreakdown[];
};

export function CategoryBarList({ title, items }: CategoryBarListProps) {
    const { formatCurrency, t } = useI18n();
    const max = Math.max(...items.map((item) => item.total), 1);

    return (
        <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
            <CardHeader className="pb-0">
                <CardTitle className="text-lg text-slate-900">{title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
                {items.length === 0 && (
                    <p className="text-sm leading-7 text-slate-500">{t('common.labels.noDataAvailable')}</p>
                )}
                {items.map((item) => (
                    <div key={item.key} className="space-y-2">
                        <div className="flex items-center justify-between gap-3 text-sm">
                            <span className="font-medium text-slate-700">{item.label}</span>
                            <span className="text-slate-500">{formatCurrency(item.total)}</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                            <div
                                className="h-full rounded-full bg-[linear-gradient(90deg,#0f766e,#f59e0b)]"
                                style={{ width: `${Math.max((item.total / max) * 100, 10)}%` }}
                            />
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
