export function severityClasses(value: string): string {
    switch (value) {
        case 'critical':
            return 'border-rose-200 bg-rose-50 text-rose-700';
        case 'high':
            return 'border-amber-200 bg-amber-50 text-amber-800';
        case 'medium':
            return 'border-sky-200 bg-sky-50 text-sky-700';
        default:
            return 'border-emerald-200 bg-emerald-50 text-emerald-700';
    }
}

export function statusClasses(value: string): string {
    switch (value) {
        case 'resolved':
            return 'border-emerald-200 bg-emerald-50 text-emerald-700';
        case 'monitoring':
            return 'border-sky-200 bg-sky-50 text-sky-700';
        default:
            return 'border-amber-200 bg-amber-50 text-amber-800';
    }
}

export function contractStatusClasses(value: string): string {
    switch (value) {
        case 'closed':
            return 'border-slate-200 bg-slate-100 text-slate-700';
        case 'expiring':
            return 'border-amber-200 bg-amber-50 text-amber-800';
        default:
            return 'border-teal-200 bg-teal-50 text-teal-700';
    }
}
