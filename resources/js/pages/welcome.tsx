import { Head, Link } from '@inertiajs/react';
import { ArrowRight, BarChart3, BellRing, Landmark, Radar, ShieldCheck, Sparkles, Users2 } from 'lucide-react';
import { PublicHeader } from '@/components/clara/public-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/i18n';
import type { DashboardSummary } from '@/types/clara';

type WelcomeProps = {
    summary: DashboardSummary;
    featuredMunicipalities: Array<{
        id: number;
        name: string;
        state: string;
        population: number;
    }>;
};

export default function Welcome({ summary, featuredMunicipalities }: WelcomeProps) {
    const { formatCurrency, formatNumber, t } = useI18n();

    const pillars = [
        {
            title: t('landing.pillars.clarityTitle'),
            description: t('landing.pillars.clarityDescription'),
            icon: BarChart3,
        },
        {
            title: t('landing.pillars.oversightTitle'),
            description: t('landing.pillars.oversightDescription'),
            icon: ShieldCheck,
        },
        {
            title: t('landing.pillars.indicatorsTitle'),
            description: t('landing.pillars.indicatorsDescription'),
            icon: Radar,
        },
        {
            title: t('landing.pillars.alertsTitle'),
            description: t('landing.pillars.alertsDescription'),
            icon: BellRing,
        },
    ];

    return (
        <>
            <Head title={t('landing.title')} />

            <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.18),_transparent_35%),radial-gradient(circle_at_85%_20%,_rgba(245,158,11,0.18),_transparent_30%),linear-gradient(180deg,#f7fbfb_0%,#f4f8fb_55%,#ffffff_100%)] text-slate-900">
                <PublicHeader />

                <main className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-10 lg:px-10 lg:py-16">
                    <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-medium text-teal-700 shadow-sm">
                                <Sparkles className="size-4" />
                                {t('landing.heroBadge')}
                            </div>

                            <div className="space-y-5">
                                <h1 className="max-w-3xl text-5xl leading-[1.02] font-semibold tracking-tight text-slate-950 md:text-6xl">
                                    {t('landing.title')}
                                </h1>
                                <p className="max-w-2xl text-lg leading-8 text-slate-600">
                                    {t('landing.subtitle')}
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <Button asChild size="lg" className="rounded-full bg-slate-950 px-6 text-white hover:bg-slate-800">
                                    <Link href="/dashboard">
                                        {t('common.actions.accessDashboard')}
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>
                                <Button asChild size="lg" variant="outline" className="rounded-full border-slate-200 bg-white/80 px-6">
                                    <Link href="/municipios">{t('common.actions.exploreMunicipalities')}</Link>
                                </Button>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                                    <p className="text-sm text-slate-500">{t('landing.summary.expenses')}</p>
                                    <p className="mt-2 text-2xl font-semibold text-slate-950">
                                        {formatCurrency(summary.total_expenses, true)}
                                    </p>
                                </div>
                                <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                                    <p className="text-sm text-slate-500">{t('landing.summary.contracts')}</p>
                                    <p className="mt-2 text-2xl font-semibold text-slate-950">
                                        {formatCurrency(summary.total_contracts, true)}
                                    </p>
                                </div>
                                <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                                    <p className="text-sm text-slate-500">{t('landing.summary.alerts')}</p>
                                    <p className="mt-2 text-2xl font-semibold text-slate-950">
                                        {formatNumber(summary.active_alerts)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-slate-950 p-8 text-white shadow-[0_25px_80px_-35px_rgba(15,23,42,0.55)]">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(45,212,191,0.28),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(245,158,11,0.28),_transparent_30%)]" />
                            <div className="relative space-y-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs tracking-[0.34em] text-teal-200 uppercase">{t('landing.featuredPanel.eyebrow')}</p>
                                        <h2 className="mt-2 text-2xl font-semibold">{t('landing.featuredPanel.title')}</h2>
                                    </div>
                                    <div className="rounded-2xl bg-white/10 p-3">
                                        <Landmark className="size-6 text-amber-300" />
                                    </div>
                                </div>

                                <div className="space-y-4 rounded-[1.6rem] border border-white/10 bg-white/6 p-6 backdrop-blur">
                                    <p className="text-sm leading-7 text-slate-200">
                                        {t('landing.featuredPanel.intro')}
                                    </p>
                                    <ul className="space-y-3 text-sm leading-7 text-slate-100">
                                        <li>{t('landing.featuredPanel.questionOne')}</li>
                                        <li>{t('landing.featuredPanel.questionTwo')}</li>
                                        <li>{t('landing.featuredPanel.questionThree')}</li>
                                        <li>{t('landing.featuredPanel.questionFour')}</li>
                                    </ul>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    {featuredMunicipalities.slice(0, 4).map((municipality) => (
                                        <div key={municipality.id} className="rounded-3xl border border-white/10 bg-white/8 p-4">
                                            <p className="text-sm font-semibold">{municipality.name}</p>
                                            <p className="mt-1 text-sm text-slate-300">{municipality.state}</p>
                                            <p className="mt-4 text-xs tracking-[0.24em] text-slate-400 uppercase">{t('landing.featuredMunicipalityPopulation')}</p>
                                            <p className="mt-1 text-lg font-semibold text-white">
                                                {formatNumber(municipality.population)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="grid gap-5 lg:grid-cols-4">
                        {pillars.map(({ title, description, icon: Icon }) => (
                            <Card key={title} className="border-white/70 bg-white/85 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
                                <CardContent className="space-y-5 p-6">
                                    <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white">
                                        <Icon className="size-5" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
                                        <p className="text-sm leading-7 text-slate-600">{description}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </section>

                    <section className="grid gap-6 rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)] lg:grid-cols-[0.9fr_1.1fr]">
                        <div className="space-y-4">
                            <p className="text-sm font-semibold tracking-[0.28em] text-teal-700 uppercase">
                                {t('landing.impact.eyebrow')}
                            </p>
                            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                                {t('landing.impact.title')}
                            </h2>
                            <p className="text-base leading-8 text-slate-600">
                                {t('landing.impact.description')}
                            </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="rounded-3xl bg-slate-50 p-5">
                                <Users2 className="size-5 text-teal-700" />
                                <h3 className="mt-4 font-semibold text-slate-900">{t('landing.impact.sharedReadingTitle')}</h3>
                                <p className="mt-2 text-sm leading-7 text-slate-600">
                                    {t('landing.impact.sharedReadingDescription')}
                                </p>
                            </div>
                            <div className="rounded-3xl bg-slate-50 p-5">
                                <BellRing className="size-5 text-amber-600" />
                                <h3 className="mt-4 font-semibold text-slate-900">{t('landing.impact.contextualAlertsTitle')}</h3>
                                <p className="mt-2 text-sm leading-7 text-slate-600">
                                    {t('landing.impact.contextualAlertsDescription')}
                                </p>
                            </div>
                            <div className="rounded-3xl bg-slate-50 p-5">
                                <Landmark className="size-5 text-sky-700" />
                                <h3 className="mt-4 font-semibold text-slate-900">{t('landing.impact.municipalFocusTitle')}</h3>
                                <p className="mt-2 text-sm leading-7 text-slate-600">
                                    {t('landing.impact.municipalFocusDescription')}
                                </p>
                            </div>
                            <div className="rounded-3xl bg-slate-50 p-5">
                                <ArrowRight className="size-5 text-slate-700" />
                                <h3 className="mt-4 font-semibold text-slate-900">{t('landing.impact.evolutionBaseTitle')}</h3>
                                <p className="mt-2 text-sm leading-7 text-slate-600">
                                    {t('landing.impact.evolutionBaseDescription')}
                                </p>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}
