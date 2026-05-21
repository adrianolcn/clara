import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, FileBarChart2, Wallet } from 'lucide-react';
import { AlertPill } from '@/components/clara/alert-pill';
import { CategoryBarList } from '@/components/clara/category-bar-list';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { alertStatusTranslationKey, alertSeverityTranslationKey, categoryTranslationKey, documentTypeTranslationKey, useI18n } from '@/i18n';
import type { DashboardPayload } from '@/types/clara';

type MunicipalityShowProps = {
    municipality: {
        id: number;
        name: string;
        state: string;
        ibge_code: string;
        population: number;
    };
    dashboard: DashboardPayload;
};

export default function MunicipalityShow({ municipality, dashboard }: MunicipalityShowProps) {
    const { formatCurrency, formatNumber, formatPercentage, t } = useI18n();
    const citizenReadingMeta = dashboard.citizen_reading_meta;
    const citizenReadingContext = citizenReadingMeta.municipality_name
        ? t('dashboard.citizenReading.contextMunicipality', { municipality: citizenReadingMeta.municipality_name })
        : t('dashboard.citizenReading.contextGeneral');
    const citizenReading = citizenReadingMeta.has_sufficient_data
        ? `${t('dashboard.citizenReading.summary', {
              context: citizenReadingContext,
              share: citizenReadingMeta.top_three_share,
          })}${citizenReadingMeta.lead_supplier_name && citizenReadingMeta.lead_supplier_share >= 18
              ? t('dashboard.citizenReading.leadSupplier', {
                    supplier: citizenReadingMeta.lead_supplier_name,
                })
              : ''}`
        : t('dashboard.citizenReading.noData', { context: citizenReadingContext });

    return (
        <>
            <Head title={municipality.name} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <p className="text-sm font-semibold tracking-[0.28em] text-teal-700 uppercase">{t('municipalities.detailPageTitle')}</p>
                            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">{municipality.name}</h1>
                            <p className="text-base leading-8 text-slate-600">
                                {municipality.state} • IBGE {municipality.ibge_code} • {t('common.labels.population')} {formatNumber(municipality.population)}
                            </p>
                        </div>

                        <Button asChild variant="outline" className="rounded-full">
                            <Link href="/municipios">
                                <ArrowLeft className="size-4" />
                                {t('common.actions.backToMunicipalities')}
                            </Link>
                        </Button>
                    </div>
                </section>

                <section className="grid gap-4 md:grid-cols-3">
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">{t('dashboard.stats.totalExpensesTitle')}</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatCurrency(dashboard.summary.total_expenses)}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">{t('common.labels.totalContracts')}</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatCurrency(dashboard.summary.total_contracts)}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">{t('common.labels.topThreeConcentration')}</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatPercentage(dashboard.concentration.top_three_share)}</p>
                        </CardContent>
                    </Card>
                </section>

                <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                    <CategoryBarList
                        title={t('municipalities.categoryDistribution')}
                        items={dashboard.expenses_by_category.map((item) => ({
                            ...item,
                            label: t(categoryTranslationKey(item.key)),
                        }))}
                    />

                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">{t('municipalities.detailCitizenReadingTitle')}</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{citizenReading}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {dashboard.supplier_ranking.slice(0, 4).map((supplier) => (
                                <div key={supplier.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="font-semibold text-slate-900">{supplier.name}</p>
                                            <p className="mt-1 text-sm text-slate-500">{t(documentTypeTranslationKey(supplier.document_type_value))}</p>
                                        </div>
                                        <p className="text-sm font-semibold text-slate-700">{formatPercentage(supplier.share)}</p>
                                    </div>
                                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                        <div className="inline-flex items-center gap-2 text-sm text-slate-600">
                                            <Wallet className="size-4" />
                                            {formatCurrency(supplier.expense_total)}
                                        </div>
                                        <div className="inline-flex items-center gap-2 text-sm text-slate-600">
                                            <FileBarChart2 className="size-4" />
                                            {formatCurrency(supplier.contract_total)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </section>

                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-slate-950">{t('municipalities.detailRecentAlertsTitle')}</h2>
                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                {t('municipalities.detailRecentAlertsDescription')}
                            </p>
                        </div>

                        <div className="grid gap-4 xl:grid-cols-2">
                            {dashboard.recent_alerts.map((alert) => (
                                <div key={alert.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <AlertPill type="severity" value={alert.severity} label={t(alertSeverityTranslationKey(alert.severity))} />
                                        <AlertPill type="status" value={alert.status} label={t(alertStatusTranslationKey(alert.status))} />
                                    </div>
                                    <h3 className="mt-3 text-base font-semibold text-slate-900">{alert.title}</h3>
                                    <p className="mt-2 text-sm leading-7 text-slate-600">{alert.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

MunicipalityShow.layout = {
    breadcrumbs: [
        {
            title: 'navigation.municipalities',
            href: '/municipios',
        },
    ],
};
