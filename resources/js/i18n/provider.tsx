import { createContext, startTransition, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import enUS from '@/i18n/locales/en-US';
import ptBR from '@/i18n/locales/pt-BR';

type TranslationTree = {
    [key: string]: string | TranslationTree;
};

const dictionaries = {
    'pt-BR': ptBR,
    'en-US': enUS,
} as const;

export type Locale = keyof typeof dictionaries;
type DictionarySchema = typeof ptBR;
type Primitive = string | number;
type TranslationParams = Record<string, Primitive>;

type TranslationKeyOf<T extends TranslationTree> = {
    [K in keyof T & string]: T[K] extends string
        ? K
        : T[K] extends TranslationTree
          ? `${K}.${TranslationKeyOf<T[K]>}`
          : never;
}[keyof T & string];

export type TranslationKey = TranslationKeyOf<DictionarySchema>;

const defaultLocale: Locale = 'pt-BR';
const storageKey = 'clara_locale';

type I18nContextValue = {
    locale: Locale;
    locales: Locale[];
    setLocale: (locale: Locale) => void;
    t: (key: TranslationKey, params?: TranslationParams) => string;
    formatNumber: (value: number) => string;
    formatCurrency: (value: number, compact?: boolean) => string;
    formatPercentage: (value: number) => string;
    formatDate: (value: string | null | undefined) => string | null;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
    return value === 'pt-BR' || value === 'en-US';
}

function resolveInitialLocale(): Locale {
    if (typeof window === 'undefined') {
        return defaultLocale;
    }

    try {
        const storedLocale = window.localStorage.getItem(storageKey);

        return isLocale(storedLocale) ? storedLocale : defaultLocale;
    } catch {
        return defaultLocale;
    }
}

function getMessage(dictionary: TranslationTree, key: string): string | null {
    const message = key.split('.').reduce<string | TranslationTree | undefined>((current, segment) => {
        if (current && typeof current !== 'string') {
            return current[segment];
        }

        return undefined;
    }, dictionary);

    return typeof message === 'string' ? message : null;
}

function interpolate(template: string, params?: TranslationParams): string {
    if (!params) {
        return template;
    }

    return template.replace(/\{(\w+)\}/g, (_, token: string) => {
        const replacement = params[token];

        return replacement !== undefined ? String(replacement) : `{${token}}`;
    });
}

function getCurrencyFormatter(locale: Locale, compact: boolean): Intl.NumberFormat {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'BRL',
        notation: compact ? 'compact' : 'standard',
        maximumFractionDigits: compact ? 1 : 0,
    });
}

function getDateFormatter(locale: Locale): Intl.DateTimeFormat {
    return new Intl.DateTimeFormat(locale, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

export function I18nProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(resolveInitialLocale);

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.lang = locale;
        }

        try {
            window.localStorage.setItem(storageKey, locale);
        } catch {
            // Ignore storage issues and keep runtime locale in memory.
        }
    }, [locale]);

    const setLocale = (nextLocale: Locale) => {
        startTransition(() => {
            setLocaleState(nextLocale);
        });
    };

    const t = (key: TranslationKey, params?: TranslationParams): string => {
        const message =
            getMessage(dictionaries[locale], key) ??
            getMessage(dictionaries[defaultLocale], key) ??
            key;

        return interpolate(message, params);
    };

    const formatNumber = (value: number): string => {
        return new Intl.NumberFormat(locale).format(value);
    };

    const formatCurrency = (value: number, compact = false): string => {
        return getCurrencyFormatter(locale, compact).format(value);
    };

    const formatPercentage = (value: number): string => {
        return new Intl.NumberFormat(locale, {
            style: 'percent',
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
        }).format(value / 100);
    };

    const formatDate = (value: string | null | undefined): string | null => {
        if (!value) {
            return null;
        }

        const date = new Date(`${value}T00:00:00`);

        if (Number.isNaN(date.getTime())) {
            return value;
        }

        return getDateFormatter(locale).format(date);
    };

    return (
        <I18nContext.Provider
            value={{
                locale,
                locales: Object.keys(dictionaries) as Locale[],
                setLocale,
                t,
                formatNumber,
                formatCurrency,
                formatPercentage,
                formatDate,
            }}
        >
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n(): I18nContextValue {
    const context = useContext(I18nContext);

    if (!context) {
        throw new Error('useI18n must be used within an I18nProvider.');
    }

    return context;
}

export function getDefaultLocale(): Locale {
    return defaultLocale;
}

export function getLocaleStorageKey(): string {
    return storageKey;
}
