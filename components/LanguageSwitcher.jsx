'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { routing } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

const localeLabels = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
};

export default function LanguageSwitcher() {
  const t = useTranslations('LanguageSwitcher');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (e) => {
    const nextLocale = e.target.value;
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <select
      value={locale}
      onChange={handleChange}
      aria-label={t('label')}
      className="px-3 py-2 text-sm border border-slate-200 rounded-full bg-white text-slate-600 outline-none cursor-pointer hover:border-slate-300 transition"
    >
      {routing.locales.map((loc) => (
        <option key={loc} value={loc}>
          {localeLabels[loc]}
        </option>
      ))}
    </select>
  );
}
