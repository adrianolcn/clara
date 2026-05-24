import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Building2, FileBarChart2, Scale, Wallet } from 'lucide-react';
import { AlertNarrative } from '@/components/clara/alert-narrative';
import { AlertPill } from '@/components/clara/alert-pill';
import { CategoryBarList } from '@/components/clara/category-bar-list';
import { ContractStatusPill } from '@/components/clara/contract-status-pill';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { alertSeverityTranslationKey, alertStatusTranslationKey, categoryTranslationKey, documentTypeTranslationKey, useI18n } from '@/i18n';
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
    const { formatCurrency, formatDate, formatNumber, formatPercentage, t } = useI18n();
    const detail = dashboard.detail;
    const citizenReadingMeta = detail?.citizen_reading_meta;

    const citizenReading = citizenReadingMeta
        ? [
              t('municipalities.detail.readingSummary', {
                  municipality: citizenReadingMeta.municipality_name,
                  share: formatPercentage(citizenReadingMeta.top_three_share),
              }),
              citizenReadingMeta.lead_supplier_name
                  ? t('municipalities.detail.readingLeadSupplier', {
                        supplier: citizenReadingMeta.lead_supplier_name,
                        share: formatPercentage(citizenReadingMeta.lead_supplier_share),
                    })
                  : null,
              citizenReadingMeta.leading_category_key
                  ? t('municipalities.detail.readingLeadingCategory', {
                        category: t(categoryTranslationKey(citizenReadingMeta.leading_category_key)),
                        share: formatPercentage(citizenReadingMeta.leading_category_share),
                    })
                  : null,
              citizenReadingMeta.expiring_contracts_count > 0
                  ? t('municipalities.detail.readingExpiringContracts', {
                        count: formatNumber(citizenReadingMeta.expiring_contracts_count),
                    })
                  : null,
          ].filter(Boolean)
        : [];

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

                <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">{t('common.labels.activeAlerts')}</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatNumber(dashboard.summary.active_alerts)}</p>
                        </CardContent>
                    </Card>
                </section>

                <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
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
                            <p className="text-sm leading-7 text-slate-600">{t('municipalities.detail.readingDescription')}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            <div className="rounded-[1.6rem] border border-teal-100 bg-teal-50/70 p-5">
                                <div className="space-y-3 text-sm leading-7 text-slate-700">
                                    {citizenReading.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                    <p className="text-xs leading-6 text-slate-500">{t('municipalities.detail.readingDisclaimer')}</p>
                                </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                {detail?.alerts_by_severity.map((row) => (
                                    <div key={row.severity} className="rounded-3xl bg-slate-50 p-4">
                                        <p className="text-sm text-slate-500">{t(alertSeverityTranslationKey(row.severity))}</p>
                                        <p className="mt-2 text-2xl font-semibold text-slate-950">{formatNumber(row.count)}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </section>

                <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">{t('municipalities.detail.largestSuppliersTitle')}</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{t('municipalities.detail.largestSuppliersDescription')}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {detail?.top_suppliers.map((supplier) => (
                                <div key={supplier.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <Link href={`/fornecedores/${supplier.id}`} className="text-base font-semibold text-slate-900 transition hover:text-teal-700">
                                                {supplier.name}
                                            </Link>
                                            <p className="mt-1 text-sm text-slate-500">{t(documentTypeTranslationKey(supplier.document_type_value))}</p>
                                        </div>
                                        <Badge variant="outline" className="rounded-full border-teal-200 bg-teal-50 text-teal-700">
                                            {formatPercentage(supplier.share)}
                                        </Badge>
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

                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">{t('municipalities.detail.activeContractsTitle')}</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{t('municipalities.detail.activeContractsDescription')}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {detail?.active_contracts.length ? (
                                detail.active_contracts.map((contract) => (
                                    <div key={contract.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <div>
                                                <p className="text-xs tracking-[0.22em] text-slate-400 uppercase">{contract.contract_number}</p>
                                                <p className="mt-1 text-base font-semibold text-slate-900">{contract.object}</p>
                                            </div>
                                            <ContractStatusPill value={contract.status} />
                                        </div>
                                        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
                                            <span className="inline-flex items-center gap-2">
                                                <Building2 className="size-4" />
                                                {contract.supplier?.name ?? t('common.labels.supplierNotInformed')}
                                            </span>
                                            <span className="inline-flex items-center gap-2">
                                                <Wallet className="size-4" />
                                                {formatCurrency(contract.amount)}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm leading-7 text-slate-500">{t('common.emptyStates.contracts')}</p>
                            )}
                        </CardContent>
                    </Card>
                </section>

                <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">{t('municipalities.detail.expiringContractsTitle')}</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{t('municipalities.detail.expiringContractsDescription')}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {detail?.expiring_contracts.length ? (
                                detail.expiring_contracts.map((contract) => (
                                    <div key={contract.id} className="rounded-[1.4rem] border border-amber-100 bg-amber-50/60 p-4">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <div>
                                                <p className="text-xs tracking-[0.22em] text-amber-700 uppercase">{contract.contract_number}</p>
                                                <p className="mt-1 text-base font-semibold text-slate-900">{contract.object}</p>
                                            </div>
                                            <ContractStatusPill value={contract.status} />
                                        </div>
                                        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
                                            <span>{contract.supplier?.name ?? t('common.labels.supplierNotInformed')}</span>
                                            <span>{formatCurrency(contract.amount)}</span>
                                            <span>
                                                {contract.days_to_expire !== null
                                                    ? t('common.labels.expiresInDays', { days: formatNumber(contract.days_to_expire) })
                                                    : formatDate(contract.ended_at) ?? t('common.labels.noDate')}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm leading-7 text-slate-500">{t('common.emptyStates.expiringContracts')}</p>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">{t('municipalities.detail.elevatedSuppliersTitle')}</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{t('municipalities.detail.elevatedSuppliersDescription')}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {detail?.elevated_suppliers.length ? (
                                detail.elevated_suppliers.map((supplier) => (
                                    <div key={supplier.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <Link href={`/fornecedores/${supplier.id}`} className="text-base font-semibold text-slate-900 transition hover:text-teal-700">
                                                    {supplier.name}
                                                </Link>
                                                <p className="mt-1 text-sm text-slate-500">{formatCurrency(supplier.expense_total)}</p>
                                            </div>
                                            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                                                <Scale className="size-3.5" />
                                                {formatPercentage(supplier.share)}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm leading-7 text-slate-500">{t('common.emptyStates.suppliers')}</p>
                            )}
                        </CardContent>
                    </Card>
                </section>

                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-slate-950">{t('municipalities.detailRecentAlertsTitle')}</h2>
                            <p className="mt-2 text-sm leading-7 text-slate-600">{t('municipalities.detailRecentAlertsDescription')}</p>
                        </div>

                        <div className="grid gap-4 xl:grid-cols-2">
                            {dashboard.recent_alerts.map((alert) => (
                                <div key={alert.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <AlertPill type="severity" value={alert.severity} label={t(alertSeverityTranslationKey(alert.severity))} />
                                        <AlertPill type="status" value={alert.status} label={t(alertStatusTranslationKey(alert.status))} />
                                    </div>
                                    <div className="mt-3">
                                        <AlertNarrative alert={alert} />
                                    </div>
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
