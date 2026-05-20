import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, FileBarChart2, Wallet } from 'lucide-react';
import { AlertPill } from '@/components/clara/alert-pill';
import { CategoryBarList } from '@/components/clara/category-bar-list';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatPercentage, numberFormatter } from '@/lib/clara';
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
    return (
        <>
            <Head title={municipality.name} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <p className="text-sm font-semibold tracking-[0.28em] text-teal-700 uppercase">Visao municipal</p>
                            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">{municipality.name}</h1>
                            <p className="text-base leading-8 text-slate-600">
                                {municipality.state} • IBGE {municipality.ibge_code} • Populacao {numberFormatter.format(municipality.population)}
                            </p>
                        </div>

                        <Button asChild variant="outline" className="rounded-full">
                            <Link href="/municipios">
                                <ArrowLeft className="size-4" />
                                Voltar para municipios
                            </Link>
                        </Button>
                    </div>
                </section>

                <section className="grid gap-4 md:grid-cols-3">
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">Despesas analisadas</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatCurrency(dashboard.summary.total_expenses)}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">Total em contratos</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatCurrency(dashboard.summary.total_contracts)}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-500">Concentracao dos 3 maiores</p>
                            <p className="mt-3 text-3xl font-semibold text-slate-950">{formatPercentage(dashboard.concentration.top_three_share)}</p>
                        </CardContent>
                    </Card>
                </section>

                <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                    <CategoryBarList title="Distribuicao por categoria" items={dashboard.expenses_by_category} />

                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">Leitura cidada do municipio</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">{dashboard.citizen_reading}</p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {dashboard.supplier_ranking.slice(0, 4).map((supplier) => (
                                <div key={supplier.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="font-semibold text-slate-900">{supplier.name}</p>
                                            <p className="mt-1 text-sm text-slate-500">{supplier.document_type}</p>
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
                            <h2 className="text-xl font-semibold text-slate-950">Alertas recentes</h2>
                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                Os alertas abaixo ajudam a orientar o acompanhamento social deste municipio.
                            </p>
                        </div>

                        <div className="grid gap-4 xl:grid-cols-2">
                            {dashboard.recent_alerts.map((alert) => (
                                <div key={alert.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <AlertPill type="severity" value={alert.severity} label={alert.severity_label} />
                                        <AlertPill type="status" value={alert.status} label={alert.status_label} />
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
            title: 'Municipios',
            href: '/municipios',
        },
    ],
};
