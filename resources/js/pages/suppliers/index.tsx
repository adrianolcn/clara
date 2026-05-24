import { FormEvent, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Building2, FileBarChart2, Wallet } from 'lucide-react';
import { PaginationLinks } from '@/components/clara/pagination-links';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { documentTypeTranslationKey, useI18n } from '@/i18n';
import type { Paginated, SupplierItem } from '@/types/clara';

type SuppliersPageProps = {
    filters: {
        search?: string | null;
    };
    suppliers: Paginated<SupplierItem>;
};

export default function SuppliersIndex({ filters, suppliers }: SuppliersPageProps) {
    const [search, setSearch] = useState(filters.search ?? '');
    const { formatCurrency, t } = useI18n();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get('/fornecedores', search ? { search } : {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    return (
        <>
            <Head title={t('suppliers.pageTitle')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <p className="text-sm font-semibold tracking-[0.28em] text-teal-700 uppercase">{t('suppliers.heroEyebrow')}</p>
                            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">{t('suppliers.title')}</h1>
                            <p className="max-w-2xl text-base leading-8 text-slate-600">
                                {t('suppliers.subtitle')}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
                            <Input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder={t('suppliers.searchPlaceholder')}
                                className="h-11 rounded-full bg-slate-50"
                            />
                            <Button type="submit" className="h-11 rounded-full px-6">
                                {t('common.actions.search')}
                            </Button>
                        </form>
                    </div>
                </section>

                <section className="grid gap-5 xl:grid-cols-2">
                    {suppliers.data.length === 0 && (
                        <Card className="border-white/70 bg-white/90 xl:col-span-2">
                            <CardContent className="p-6 text-sm leading-7 text-slate-500">
                                {t('common.emptyStates.suppliers')}
                            </CardContent>
                        </Card>
                    )}
                    {suppliers.data.map((supplier) => (
                        <Card key={supplier.id} className="border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                            <CardHeader className="space-y-2">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <CardTitle className="text-xl text-slate-950">{supplier.name}</CardTitle>
                                        <p className="text-sm text-slate-500">{t(documentTypeTranslationKey(supplier.document_type_value))} • {supplier.document}</p>
                                    </div>
                                    <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                                        <Building2 className="size-5" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="grid gap-4 pt-0 sm:grid-cols-3">
                                <div className="rounded-3xl bg-slate-50 p-4">
                                    <div className="inline-flex items-center gap-2 text-sm text-slate-500">
                                        <Wallet className="size-4" />
                                        {t('common.labels.expenses')}
                                    </div>
                                    <p className="mt-2 font-semibold text-slate-900">{formatCurrency(supplier.expense_total)}</p>
                                </div>
                                <div className="rounded-3xl bg-slate-50 p-4">
                                    <div className="inline-flex items-center gap-2 text-sm text-slate-500">
                                        <FileBarChart2 className="size-4" />
                                        {t('common.labels.contracts')}
                                    </div>
                                    <p className="mt-2 font-semibold text-slate-900">{formatCurrency(supplier.contract_total)}</p>
                                </div>
                                <div className="rounded-3xl bg-slate-900 p-4 text-white">
                                    <p className="text-sm text-slate-300">{t('common.labels.associatedTotal')}</p>
                                    <p className="mt-2 font-semibold">{formatCurrency(supplier.combined_total)}</p>
                                </div>
                            </CardContent>
                            <CardContent className="pt-0">
                                <Button asChild variant="outline" className="rounded-full">
                                    <Link href={`/fornecedores/${supplier.id}`}>{t('common.actions.viewDetails')}</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </section>

                <section className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                    <PaginationLinks links={suppliers.links} />
                </section>
            </div>
        </>
    );
}

SuppliersIndex.layout = {
    breadcrumbs: [
        {
            title: 'navigation.suppliers',
            href: '/fornecedores',
        },
    ],
};
