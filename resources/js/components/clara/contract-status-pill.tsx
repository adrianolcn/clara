import { Badge } from '@/components/ui/badge';
import { contractStatusTranslationKey, useI18n } from '@/i18n';
import { contractStatusClasses } from '@/lib/clara';
import { cn } from '@/lib/utils';

type ContractStatusPillProps = {
    value: string;
};

export function ContractStatusPill({ value }: ContractStatusPillProps) {
    const { t } = useI18n();

    return (
        <Badge variant="outline" className={cn('rounded-full px-2.5 py-1 text-xs font-semibold', contractStatusClasses(value))}>
            {t(contractStatusTranslationKey(value))}
        </Badge>
    );
}
