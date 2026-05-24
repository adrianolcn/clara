export { getDefaultLocale, getLocaleStorageKey, I18nProvider, useI18n } from './provider';
export type { Locale, TranslationKey } from './provider';

export function categoryTranslationKey(value: string): TranslationKey {
    return `common.enums.categories.${value}` as TranslationKey;
}

export function documentTypeTranslationKey(value: string): TranslationKey {
    return `common.enums.documentTypes.${value}` as TranslationKey;
}

export function alertSeverityTranslationKey(value: string): TranslationKey {
    return `common.enums.alertSeverity.${value}` as TranslationKey;
}

export function alertStatusTranslationKey(value: string): TranslationKey {
    return `common.enums.alertStatus.${value}` as TranslationKey;
}

export function alertTypeTranslationKey(value: string): TranslationKey {
    return `common.enums.alertTypes.${value}` as TranslationKey;
}

export function contractStatusTranslationKey(value: string): TranslationKey {
    return `common.enums.contractStatus.${value}` as TranslationKey;
}
