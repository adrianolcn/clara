import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n';
import type { PaginationLink } from '@/types/clara';

function readableLabel(label: string, previousLabel: string, nextLabel: string): string {
    return label
        .replace('&laquo;', '«')
        .replace('&raquo;', '»')
        .replace('Previous', previousLabel)
        .replace('Next', nextLabel);
}

export function PaginationLinks({ links }: { links: PaginationLink[] }) {
    const { t } = useI18n();

    return (
        <div className="flex flex-wrap items-center gap-2">
            {links.map((link, index) => (
                <Button
                    key={`${link.label}-${index}`}
                    asChild={Boolean(link.url)}
                    variant={link.active ? 'default' : 'outline'}
                    className="rounded-full"
                >
                    {link.url ? (
                        <Link href={link.url}>
                            {readableLabel(link.label, t('common.pagination.previous'), t('common.pagination.next'))}
                        </Link>
                    ) : (
                        <span>{readableLabel(link.label, t('common.pagination.previous'), t('common.pagination.next'))}</span>
                    )}
                </Button>
            ))}
        </div>
    );
}
