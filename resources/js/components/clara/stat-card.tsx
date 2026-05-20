import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

type StatCardProps = {
    title: string;
    value: string;
    description: string;
    icon: LucideIcon;
};

export function StatCard({ title, value, description, icon: Icon }: StatCardProps) {
    return (
        <Card className="gap-0 overflow-hidden border-white/70 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
            <CardContent className="space-y-4 p-6">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium text-slate-500">{title}</p>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
                    </div>
                    <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white">
                        <Icon className="size-5" />
                    </div>
                </div>
                <p className="text-sm leading-6 text-slate-600">{description}</p>
            </CardContent>
        </Card>
    );
}
