import { FormEvent, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { AlertTriangle, Search } from 'lucide-react';
import { AlertPill } from '@/components/clara/alert-pill';
import { PaginationLinks } from '@/components/clara/pagination-links';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { alertSeverityTranslationKey, alertStatusTranslationKey, alertTypeTranslationKey, useI18n } from '@/i18n';
import type { Paginated, TransparencyAlertItem } from '@/types/clara';

type AlertsPageProps = {
    filters: {
        severity?: string | null;
        status?: string | null;
        search?: string | null;
    };
    options: {
        severities: Array<{ value: string; label: string }>;
        statuses: Array<{ value: string; label: string }>;
    };
    alerts: Paginated<TransparencyAlertItem>;
};

export default function AlertsIndex({ filters, options, alerts }: AlertsPageProps) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [severity, setSeverity] = useState(filters.severity ?? 'all');
    const [status, setStatus] = useState(filters.status ?? 'all');
    const { formatDate, t } = useI18n();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get(
            '/alertas',
            {
                search: search || undefined,
                severity: severity === 'all' ? undefined : severity,
                status: status === 'all' ? undefined : status,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    return (
        <>
            <Head title={t('alerts.pageTitle')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="space-y-5">
                        <div className="space-y-3">
                            <p className="text-sm font-semibold tracking-[0.28em] text-teal-700 uppercase">{t('alerts.heroEyebrow')}</p>
                            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">{t('alerts.title')}</h1>
                            <p className="max-w-2xl text-base leading-8 text-slate-600">
                                {t('alerts.subtitle')}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
                            <div className="relative">
                                <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder={t('alerts.searchPlaceholder')}
                                    className="h-11 rounded-full bg-slate-50 pl-11"
                                />
                            </div>

                            <Select value={severity} onValueChange={setSeverity}>
                                <SelectTrigger className="h-11 w-full rounded-full bg-slate-50">
                                    <SelectValue placeholder={t('common.filters.severity')} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">{t('common.filters.allSeverities')}</SelectItem>
                                    {options.severities.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {t(alertSeverityTranslationKey(item.value))}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select value={status} onValueChange={setStatus}>
                                <SelectTrigger className="h-11 w-full rounded-full bg-slate-50">
                                    <SelectValue placeholder={t('common.filters.status')} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">{t('common.filters.allStatuses')}</SelectItem>
                                    {options.statuses.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {t(alertStatusTranslationKey(item.value))}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Button type="submit" className="h-11 rounded-full px-6">
                                {t('common.actions.filter')}
                            </Button>
                        </form>
                    </div>
                </section>

                <section className="grid gap-5">
                    {alerts.data.length === 0 && (
                        <Card className="border-white/70 bg-white/90">
                            <CardContent className="p-6 text-sm leading-7 text-slate-500">
                                {t('common.emptyStates.alerts')}
                            </CardContent>
                        </Card>
                    )}
                    {alerts.data.map((alert) => (
                        <Card key={alert.id} className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                            <CardHeader className="space-y-2">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="space-y-3">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <AlertPill type="severity" value={alert.severity} label={t(alertSeverityTranslationKey(alert.severity))} />
                                            <AlertPill type="status" value={alert.status} label={t(alertStatusTranslationKey(alert.status))} />
                                        </div>
                                        <CardTitle className="text-xl text-slate-950">{alert.title}</CardTitle>
                                    </div>
                                    <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                                        <AlertTriangle className="size-5" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4 pt-0">
                                <p className="text-sm leading-7 text-slate-600">{alert.description}</p>
                                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                                    <span>{t(alertTypeTranslationKey(alert.type))}</span>
                                    <span>{alert.municipality ?? t('common.labels.municipalityNotInformed')}</span>
                                    <span>{formatDate(alert.detected_at) ?? t('common.labels.noDate')}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </section>

                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <PaginationLinks links={alerts.links} />
                </section>
            </div>
        </>
    );
}

AlertsIndex.layout = {
    breadcrumbs: [
        {
            title: 'navigation.alerts',
            href: '/alertas',
        },
    ],
};
