import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import type { PaginationLink } from '@/types/clara';

function readableLabel(label: string): string {
    return label
        .replace('&laquo;', '«')
        .replace('&raquo;', '»')
        .replace('Previous', 'Anterior')
        .replace('Next', 'Proxima');
}

export function PaginationLinks({ links }: { links: PaginationLink[] }) {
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
                        <Link href={link.url}>{readableLabel(link.label)}</Link>
                    ) : (
                        <span>{readableLabel(link.label)}</span>
                    )}
                </Button>
            ))}
        </div>
    );
}
