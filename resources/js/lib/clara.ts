export const numberFormatter = new Intl.NumberFormat('pt-BR');

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
});

const compactCurrencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    notation: 'compact',
    maximumFractionDigits: 1,
});

export function formatCurrency(value: number, compact = false): string {
    return compact
        ? compactCurrencyFormatter.format(value)
        : currencyFormatter.format(value);
}

export function formatPercentage(value: number): string {
    return `${value.toFixed(1).replace('.', ',')}%`;
}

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
