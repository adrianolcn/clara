import { Globe } from 'lucide-react';
import { useI18n } from '@/i18n';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function LocaleSwitcher({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
    const { locale, locales, setLocale, t } = useI18n();

    return (
        <Select value={locale} onValueChange={(value) => setLocale(value as typeof locale)}>
            <SelectTrigger
                aria-label={t('common.language')}
                className={
                    variant === 'dark'
                        ? 'h-10 w-[150px] rounded-full border-white/15 bg-white/10 text-white data-[placeholder]:text-slate-300'
                        : 'h-10 w-[150px] rounded-full border-slate-200 bg-white/90 text-slate-700'
                }
            >
                <div className="flex items-center gap-2">
                    <Globe className="size-4" />
                    <SelectValue />
                </div>
            </SelectTrigger>
            <SelectContent>
                {locales.map((availableLocale) => (
                    <SelectItem key={availableLocale} value={availableLocale}>
                        {t(`common.languages.${availableLocale}`)}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
