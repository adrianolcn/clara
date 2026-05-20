import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, LogIn } from 'lucide-react';
import { BrandMark } from '@/components/clara/brand-mark';
import { Button } from '@/components/ui/button';

export function PublicHeader() {
    const { auth } = usePage().props as { auth: { user?: { name: string } | null } };

    return (
        <header className="sticky top-0 z-30 border-b border-white/60 bg-white/70 backdrop-blur-xl">
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
                <Link href="/" className="flex items-center gap-3 text-slate-900">
                    <div className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f766e,#16a34a)] text-white shadow-lg shadow-emerald-950/15">
                        <BrandMark className="size-7" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold tracking-[0.32em] text-teal-700 uppercase">
                            Clara
                        </span>
                        <span className="text-sm text-slate-600">
                            Inteligencia publica e transparencia cidada
                        </span>
                    </div>
                </Link>

                <nav className="hidden items-center gap-3 md:flex">
                    <Link href="/dashboard" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                        Dashboard
                    </Link>
                    <Link href="/municipios" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                        Municipios
                    </Link>
                    <Link href="/fornecedores" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                        Fornecedores
                    </Link>
                    <Link href="/alertas" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                        Alertas
                    </Link>
                </nav>

                <div className="flex items-center gap-2">
                    {auth?.user ? (
                        <Button asChild className="rounded-full bg-slate-900 px-5 text-white hover:bg-slate-800">
                            <Link href="/dashboard">
                                Acessar painel
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                    ) : (
                        <Button asChild variant="outline" className="rounded-full border-slate-200 bg-white px-5 text-slate-700">
                            <Link href="/login">
                                Entrar
                                <LogIn className="size-4" />
                            </Link>
                        </Button>
                    )}
                </div>
            </div>
        </header>
    );
}
