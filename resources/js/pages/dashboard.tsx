import { Head, Link, router } from '@inertiajs/react';
import { AlertTriangle, ArrowRight, Building2, FileBarChart2, Landmark, Scale, Wallet } from 'lucide-react';
import { AlertPill } from '@/components/clara/alert-pill';
import { CategoryBarList } from '@/components/clara/category-bar-list';
import { StatCard } from '@/components/clara/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatCurrency, formatPercentage, numberFormatter } from '@/lib/clara';
import type { DashboardPayload, MunicipalityOption } from '@/types/clara';

type DashboardPageProps = {
    filters: {
        municipality_id?: number | null;
    };
    municipalities: MunicipalityOption[];
    selectedMunicipality: {
        id: number;
        name: string;
        state: string;
    } | null;
    dashboard: DashboardPayload;
};

export default function Dashboard({ dashboard, filters, municipalities, selectedMunicipality }: DashboardPageProps) {
    const summary = dashboard.summary;

    const handleMunicipalityChange = (value: string) => {
        router.get(
            '/dashboard',
            value === 'all' ? {} : { municipality_id: value },
            { preserveScroll: true, preserveState: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,#0f172a_0%,#134e4a_42%,#0f766e_100%)] p-8 text-white shadow-[0_25px_80px_-35px_rgba(15,23,42,0.65)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.25),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(125,211,252,0.22),_transparent_30%)]" />
                    <div className="relative grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                        <div className="space-y-4">
                            <p className="text-sm font-semibold tracking-[0.32em] text-teal-100 uppercase">
                                Dashboard inicial
                            </p>
                            <h1 className="max-w-3xl text-4xl leading-tight font-semibold tracking-tight md:text-5xl">
                                {selectedMunicipality
                                    ? `${selectedMunicipality.name}: gastos publicos com leitura clara`
                                    : 'Visao geral dos dados simulados do Clara'}
                            </h1>
                            <p className="max-w-2xl text-base leading-8 text-slate-200">
                                Explore despesas, contratos, fornecedores e alertas iniciais com uma camada de interpretacao voltada para controle social.
                            </p>
                        </div>

                        <div className="rounded-[1.6rem] border border-white/10 bg-white/8 p-5 backdrop-blur">
                            <p className="text-xs tracking-[0.26em] text-slate-300 uppercase">Filtro de municipio</p>
                            <div className="mt-4 flex flex-col gap-3">
                                <Select
                                    value={filters.municipality_id ? String(filters.municipality_id) : 'all'}
                                    onValueChange={handleMunicipalityChange}
                                >
                                    <SelectTrigger className="w-full rounded-2xl border-white/15 bg-white/10 text-white data-[placeholder]:text-slate-300">
                                        <SelectValue placeholder="Todos os municipios" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Todos os municipios</SelectItem>
                                        {municipalities.map((municipality) => (
                                            <SelectItem key={municipality.id} value={String(municipality.id)}>
                                                {municipality.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <p className="text-sm leading-6 text-slate-200">
                                    O filtro reorganiza totais, categorias, ranking de fornecedores e alertas recentes.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Total de despesas analisadas"
                        value={formatCurrency(summary.total_expenses)}
                        description={`${numberFormatter.format(summary.expense_count)} lancamentos no recorte atual.`}
                        icon={Wallet}
                    />
                    <StatCard
                        title="Total em contratos"
                        value={formatCurrency(summary.total_contracts)}
                        description={`${numberFormatter.format(summary.contract_count)} contratos com acompanhamento inicial.`}
                        icon={FileBarChart2}
                    />
                    <StatCard
                        title="Quantidade de fornecedores"
                        value={numberFormatter.format(summary.supplier_count)}
                        description="Fornecedores com participacao no recorte consultado."
                        icon={Building2}
                    />
                    <StatCard
                        title="Alertas ativos"
                        value={numberFormatter.format(summary.active_alerts)}
                        description="Sinais que merecem observacao e contexto."
                        icon={AlertTriangle}
                    />
                </section>

                <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                    <CategoryBarList title="Despesas por categoria" items={dashboard.expenses_by_category} />

                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">Leitura cidada</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">
                                Uma traducao inicial de um indicador tecnico para apoiar acompanhamento publico.
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-5 pt-0">
                            <div className="rounded-[1.6rem] border border-teal-100 bg-teal-50/70 p-5">
                                <p className="text-base leading-8 text-slate-700">{dashboard.citizen_reading}</p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-3xl bg-slate-50 p-4">
                                    <p className="text-sm text-slate-500">Concentracao dos 3 maiores</p>
                                    <p className="mt-2 text-2xl font-semibold text-slate-950">
                                        {formatPercentage(dashboard.concentration.top_three_share)}
                                    </p>
                                </div>
                                <div className="rounded-3xl bg-slate-50 p-4">
                                    <p className="text-sm text-slate-500">Alertas recentes</p>
                                    <p className="mt-2 text-2xl font-semibold text-slate-950">
                                        {numberFormatter.format(dashboard.recent_alerts.length)}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </section>

                <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">Maiores fornecedores</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">
                                Ranking inicial com peso das despesas e contratos associados.
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {dashboard.supplier_ranking.map((supplier, index) => (
                                <div key={supplier.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">Top {index + 1}</p>
                                            <p className="mt-1 text-base font-semibold text-slate-900">{supplier.name}</p>
                                            <p className="mt-1 text-sm text-slate-500">
                                                {supplier.document_type} • {supplier.document}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-slate-500">Peso nas despesas</p>
                                            <p className="mt-1 text-xl font-semibold text-slate-950">
                                                {formatPercentage(supplier.share)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                        <div>
                                            <p className="text-sm text-slate-500">Despesas</p>
                                            <p className="mt-1 font-semibold text-slate-800">{formatCurrency(supplier.expense_total)}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-500">Contratos</p>
                                            <p className="mt-1 font-semibold text-slate-800">{formatCurrency(supplier.contract_total)}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <Button asChild variant="outline" className="w-full rounded-full">
                                <Link href="/fornecedores">
                                    Ver pagina completa de fornecedores
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                        <CardHeader className="space-y-2">
                            <CardTitle className="text-lg text-slate-900">Alertas recentes</CardTitle>
                            <p className="text-sm leading-7 text-slate-600">
                                Sinais simulados para ajudar a priorizar perguntas e monitoramento.
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-0">
                            {dashboard.recent_alerts.map((alert) => (
                                <div key={alert.id} className="rounded-[1.4rem] border border-slate-100 bg-slate-50/80 p-4">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <AlertPill type="severity" value={alert.severity} label={alert.severity_label} />
                                        <AlertPill type="status" value={alert.status} label={alert.status_label} />
                                    </div>
                                    <h3 className="mt-3 text-base font-semibold text-slate-900">{alert.title}</h3>
                                    <p className="mt-2 text-sm leading-7 text-slate-600">{alert.description}</p>
                                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                                        <span className="inline-flex items-center gap-2">
                                            <Scale className="size-4" />
                                            {alert.type_label}
                                        </span>
                                        <span className="inline-flex items-center gap-2">
                                            <Landmark className="size-4" />
                                            {alert.municipality ?? 'Municipio nao informado'}
                                        </span>
                                    </div>
                                </div>
                            ))}

                            <Button asChild variant="outline" className="w-full rounded-full">
                                <Link href="/alertas">
                                    Explorar todos os alertas
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
    ],
};
