import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Building2, FileBarChart2, Landmark, Wallet } from 'lucide-react';
import { AlertNarrative } from '@/components/clara/alert-narrative';
import { AlertPill } from '@/components/clara/alert-pill';
import { CategoryBarList } from '@/components/clara/category-bar-list';
import { ContractStatusPill } from '@/components/clara/contract-status-pill';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { alertSeverityTranslationKey, alertStatusTranslationKey, categoryTranslationKey, documentTypeTranslationKey, useI18n } from '@/i18n';
import type { SupplierDetailPayload } from '@/types/clara';

type SupplierShowProps = {
    supplier: {
        id: number;
        name: string;
        document: string;
        document_type: string;
        document_type_value: string;
    };
    insights: SupplierDetailPayload;
};

export default function SupplierShow({ supplier, insights }: SupplierShowProps) {
    const { formatCurrency, formatNumber, formatPercentage, t } = useI18n();
    const citizenReadingMeta = insights.citizen_reading_meta;

    const citizenReading = [
        t('suppliers.detail.readingSummary', {
            supplier: citizenReadingMeta.supplier_name,
            count: formatNumber(citizenReadingMeta.municipality_count),
        }),
        citizenReadingMeta.top_municipality_name
            ? t('suppliers.detail.readingTopMunicipality', {
                  municipality: citizenReadingMeta.top_municipality_name,
                  share: formatPercentage(citizenReadingMeta.top_municipality_share),
              })
            : null,
        citizenReadingMeta.top_category_key
            ? t('suppliers.detail.readingTopCategory', {
                  category: t(categoryTranslationKey(citizenReadingMeta.top_category_key)),
                  share: formatPercentage(citizenReadingMeta.top_category_share),
              })
            : null,
        citizenReadingMeta.expiring_contracts_count > 0
            ? t('suppliers.detail.readingExpiringContracts', {
                  count: formatNumber(citizenReadingMeta.expiring_contracts_count),
              })
            : null,
    ].filter(Boolean);

    return (
        <>
            <Head title={supplier.name} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <p className="text-sm font-semibold tracking-[0.28em] text-teal-700 uppercase">{t('suppliers.detail.pageEyebrow')}</p>
                            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">{supplier.name}</h1>
                            <p className="text-base leading-8 text-slate-600">
                                {t(documentTypeTranslationKey(supplier.document_type_value))} • {supplier.document}
                            </p>
                        </div>

                        <Button asChild variant="outline" className="rounded-full">
                            <Link href="/fornecedores">
                                <ArrowLeft className="size-4" />
                                {t('common.actions.backToSuppliers')}
                            </Link>
                        </Button>
                    </div>
                </section>

                <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">{t('suppliers.detail.totalExpensesReceived')}</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatCurrency(insights.summary.expense_total)}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">{t('suppliers.detail.totalContractsValue')}</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatCurrency(insights.summary.contract_total)}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">{t('suppliers.detail.municipalitiesCount')}</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatNumber(insights.summary.municipality_count)}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">{t('suppliers.detail.associatedAlertsCount')}</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatNumber(insights.summary.associated_alert_count)}</p>
                        </CardContent>
                    </Card>
                </section>

                <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">{t('suppliers.detail.municipalitiesTitle')}</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{t('suppliers.detail.municipalitiesDescription')}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {insights.municipalities.length ? (
                                insights.municipalities.map((municipality) => (
                                    <div key={municipality.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <Link href={`/municipios/${municipality.id}`} className="text-base font-semibold text-slate-900 transition hover:text-teal-700">
                                                    {municipality.name}
                                                </Link>
                                                <p className="mt-1 text-sm text-slate-500">{municipality.state}</p>
                                            </div>
                                            <div className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                                                {formatPercentage(municipality.share_of_supplier_expenses)}
                                            </div>
                                        </div>
                                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                            <div className="inline-flex items-center gap-2 text-sm text-slate-600">
                                                <Wallet className="size-4" />
                                                {formatCurrency(municipality.expense_total)}
                                            </div>
                                            <div className="inline-flex items-center gap-2 text-sm text-slate-600">
                                                <FileBarChart2 className="size-4" />
                                                {formatCurrency(municipality.contract_total)}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm leading-7 text-slate-500">{t('common.emptyStates.suppliers')}</p>
                            )}
                        </CardContent>
                    </Card>

                    <CategoryBarList
                        title={t('suppliers.detail.topCategoriesTitle')}
                        items={insights.top_categories.map((item) => ({
                            ...item,
                            label: `${t(categoryTranslationKey(item.key))} • ${formatPercentage(item.share)}`,
                        }))}
                    />
                </section>

                <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">{t('suppliers.detail.citizenReadingTitle')}</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{t('suppliers.detail.citizenReadingDescription')}</p>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="rounded-[1.6rem] border border-teal-100 bg-teal-50/70 p-5">
                                <div className="space-y-3 text-sm leading-7 text-slate-700">
                                    {citizenReading.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                    <p className="text-xs leading-6 text-slate-500">{t('suppliers.detail.readingDisclaimer')}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">{t('suppliers.detail.contractsTitle')}</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{t('suppliers.detail.contractsDescription')}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {insights.contracts.length ? (
                                insights.contracts.map((contract) => (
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
                                                <Landmark className="size-4" />
                                                {contract.municipality?.name ?? t('common.labels.municipalityNotInformed')}
                                            </span>
                                            <span className="inline-flex items-center gap-2">
                                                <Wallet className="size-4" />
                                                {formatCurrency(contract.amount)}
                                            </span>
                                            {contract.days_to_expire !== null && (
                                                <span>{t('common.labels.expiresInDays', { days: formatNumber(contract.days_to_expire) })}</span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm leading-7 text-slate-500">{t('common.emptyStates.contracts')}</p>
                            )}
                        </CardContent>
                    </Card>
                </section>

                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-slate-950">{t('suppliers.detail.alertsTitle')}</h2>
                            <p className="mt-2 text-sm leading-7 text-slate-600">{t('suppliers.detail.alertsDescription')}</p>
                        </div>

                        <div className="grid gap-4 xl:grid-cols-2">
                            {insights.alerts.length ? (
                                insights.alerts.map((alert) => (
                                    <div key={alert.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <AlertPill type="severity" value={alert.severity} label={t(alertSeverityTranslationKey(alert.severity))} />
                                            <AlertPill type="status" value={alert.status} label={t(alertStatusTranslationKey(alert.status))} />
                                        </div>
                                        <div className="mt-3">
                                            <AlertNarrative alert={alert} />
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm leading-7 text-slate-500">{t('common.emptyStates.associatedAlerts')}</p>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

SupplierShow.layout = {
    breadcrumbs: [
        {
            title: 'navigation.suppliers',
            href: '/fornecedores',
        },
    ],
};
