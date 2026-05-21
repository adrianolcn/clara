import AppLogoIcon from '@/components/app-logo-icon';
import { useI18n } from '@/i18n';

export default function AppLogo() {
    const { t } = useI18n();

    return (
        <>
            <div className="flex aspect-square size-9 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f766e,#16a34a)] text-white shadow-lg shadow-emerald-950/20">
                <AppLogoIcon className="size-5" />
            </div>
            <div className="ml-1 grid flex-1 text-left">
                <span className="truncate text-xs font-semibold tracking-[0.28em] text-teal-200 uppercase">
                    {t('common.appName')}
                </span>
                <span className="truncate text-sm leading-tight font-semibold text-white">
                    {t('common.appTagline')}
                </span>
            </div>
        </>
    );
}
