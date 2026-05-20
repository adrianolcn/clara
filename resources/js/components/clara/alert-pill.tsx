import { Badge } from '@/components/ui/badge';
import { severityClasses, statusClasses } from '@/lib/clara';
import { cn } from '@/lib/utils';

type AlertPillProps = {
    type: 'severity' | 'status';
    value: string;
    label: string;
};

export function AlertPill({ type, value, label }: AlertPillProps) {
    return (
        <Badge
            variant="outline"
            className={cn(
                'rounded-full px-2.5 py-1 text-xs font-semibold',
                type === 'severity' ? severityClasses(value) : statusClasses(value),
            )}
        >
            {label}
        </Badge>
    );
}
