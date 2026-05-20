import { FormEvent, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowRight, Building2, Landmark } from 'lucide-react';
import { PaginationLinks } from '@/components/clara/pagination-links';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { formatCurrency, numberFormatter } from '@/lib/clara';
import type { MunicipalityItem, Paginated } from '@/types/clara';

type MunicipalitiesPageProps = {
    filters: {
        search?: string | null;
    };
    municipalities: Paginated<MunicipalityItem>;
};

export default function MunicipalitiesIndex({ filters, municipalities }: MunicipalitiesPageProps) {
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get('/municipios', search ? { search } : {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    return (
        <>
            <Head title="Municipios" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <p className="text-sm font-semibold tracking-[0.28em] text-teal-700 uppercase">Mapa municipal</p>
                            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">Municipios cadastrados</h1>
                            <p className="max-w-2xl text-base leading-8 text-slate-600">
                                Acompanhe o panorama simulado dos municipios da Bahia desta primeira fase: populacao, volume de despesas, contratos e alertas ativos.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
                            <Input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Buscar municipio"
                                className="h-11 rounded-full bg-slate-50"
                            />
                            <Button type="submit" className="h-11 rounded-full px-6">
                                Buscar
                            </Button>
                        </form>
                    </div>
                </section>

                <section className="grid gap-5 xl:grid-cols-2">
                    {municipalities.data.map((municipality) => (
                        <Card key={municipality.id} className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                            <CardHeader className="space-y-2">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <CardTitle className="text-xl text-slate-950">{municipality.name}</CardTitle>
                                        <p className="text-sm text-slate-500">{municipality.state} • IBGE {municipality.ibge_code}</p>
                                    </div>
                                    <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                                        <Landmark className="size-5" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-5 pt-0">
                                <div className="grid gap-4 sm:grid-cols-3">
                                    <div className="rounded-3xl bg-slate-50 p-4">
                                        <p className="text-sm text-slate-500">Populacao</p>
                                        <p className="mt-2 font-semibold text-slate-900">{numberFormatter.format(municipality.population)}</p>
                                    </div>
                                    <div className="rounded-3xl bg-slate-50 p-4">
                                        <p className="text-sm text-slate-500">Despesas</p>
                                        <p className="mt-2 font-semibold text-slate-900">{formatCurrency(municipality.expense_total, true)}</p>
                                    </div>
                                    <div className="rounded-3xl bg-slate-50 p-4">
                                        <p className="text-sm text-slate-500">Alertas</p>
                                        <p className="mt-2 font-semibold text-slate-900">{numberFormatter.format(municipality.active_alerts_count)}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-4 rounded-[1.4rem] border border-slate-100 bg-slate-50/70 p-4">
                                    <div>
                                        <p className="text-sm text-slate-500">Total em contratos</p>
                                        <p className="mt-1 text-lg font-semibold text-slate-900">{formatCurrency(municipality.contract_total)}</p>
                                    </div>
                                    <Button asChild variant="outline" className="rounded-full">
                                        <Link href={`/municipios/${municipality.id}`}>
                                            Ver detalhes
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </section>

                <section className="flex flex-col gap-4 rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="flex items-center gap-3 text-sm text-slate-500">
                        <Building2 className="size-4" />
                        Exibindo {municipalities.from ?? 0} a {municipalities.to ?? 0} de {municipalities.total} municipios
                    </div>
                    <PaginationLinks links={municipalities.links} />
                </section>
            </div>
        </>
    );
}

MunicipalitiesIndex.layout = {
    breadcrumbs: [
        {
            title: 'Municipios',
            href: '/municipios',
        },
    ],
};
