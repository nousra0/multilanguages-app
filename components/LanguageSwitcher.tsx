'use client';

import { useLocale } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import Link from 'next/link';

const locales = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
  { code: 'nl', label: 'Nederlands', flag: '🇳🇱' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
] as const;

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  const getLocalizedPath = (newLocale: string) => {
    const path = pathname === '/' ? '' : pathname;
    return `/${newLocale}${path}`;
  };

  return (
    <div className="d-flex align-items-center gap-2 flex-wrap">
      {locales.map(({ code, label, flag }) => {
        const href = getLocalizedPath(code);
        const isActive = locale === code;
        return (
          <Link
            key={code}
            href={href}
            className={`lang-btn ${isActive ? 'active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            title={label}
          >
            <span className="lang-btn-flag" aria-hidden>{flag}</span>
            <span>{label}</span>
          </Link>
        );
      })}
    </div>
  );
}
