import { categoryTranslationKey, useI18n } from '@/i18n';
import type { TransparencyAlertItem } from '@/types/clara';

type AlertNarrativeProps = {
    alert: TransparencyAlertItem;
};

export function AlertNarrative({ alert }: AlertNarrativeProps) {
    const { formatNumber, formatPercentage, t } = useI18n();
    const context = alert.citizen_context;

    const summary = (() => {
        switch (alert.type) {
            case 'supplier_concentration':
                if (context.top_three_share !== null && context.lead_supplier_name) {
                    return t('alerts.narratives.supplierConcentration.summaryDetailed', {
                        share: formatPercentage(context.top_three_share),
                        supplier: context.lead_supplier_name,
                        supplierShare: formatPercentage(context.lead_supplier_share ?? 0),
                    });
                }

                return t('alerts.narratives.supplierConcentration.summary');
            case 'category_growth':
                if (context.dominant_category_key) {
                    return t('alerts.narratives.categoryGrowth.summaryDetailed', {
                        category: t(categoryTranslationKey(context.dominant_category_key)),
                        share: formatPercentage(context.dominant_category_share ?? 0),
                    });
                }

                return t('alerts.narratives.categoryGrowth.summary');
            case 'contract_expiring':
                if (context.expiring_contract_number) {
                    return t('alerts.narratives.contractExpiring.summaryDetailed', {
                        contract: context.expiring_contract_number,
                        supplier: context.expiring_contract_supplier_name ?? t('common.labels.supplierNotInformed'),
                        days: formatNumber(context.expiring_contract_days_remaining ?? 0),
                    });
                }

                return t('alerts.narratives.contractExpiring.summary');
            case 'supplier_dominance':
                if (context.elevated_supplier_name && context.elevated_supplier_share !== null) {
                    return t('alerts.narratives.supplierDominance.summaryDetailed', {
                        supplier: context.elevated_supplier_name,
                        share: formatPercentage(context.elevated_supplier_share),
                    });
                }

                return t('alerts.narratives.supplierDominance.summary');
            default:
                return alert.description;
        }
    })();

    const title = (() => {
        switch (alert.type) {
            case 'supplier_concentration':
                return t('alerts.narratives.supplierConcentration.title');
            case 'category_growth':
                return t('alerts.narratives.categoryGrowth.title');
            case 'contract_expiring':
                return t('alerts.narratives.contractExpiring.title');
            case 'supplier_dominance':
                return t('alerts.narratives.supplierDominance.title');
            default:
                return alert.title;
        }
    })();

    return (
        <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            <p className="text-sm leading-7 text-slate-600">{summary}</p>
            <p className="text-xs leading-6 text-slate-500">{t('alerts.disclaimer')}</p>
        </div>
    );
}
