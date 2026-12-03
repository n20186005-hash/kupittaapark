import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { nearbyLabels } from '@/lib/nearby-labels';
import type { Locale } from '@/i18n/routing';

export default function Footer() {
  const t = useTranslations('footer');
  const tt = useTranslations('topics');
  const locale = useLocale() as Locale;
  const prefix = `/${locale}`;
  const topicLinks = (tt.raw('links') || []) as Array<{ slug: string; title: string }>;

  return (
    <footer
      className="py-12 px-4 sm:px-6"
      style={{ background: 'var(--bg-tertiary)', borderTop: '1px solid var(--border-color)' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-8 mb-8">
          <div className="max-w-md">
            <h3 className="font-display text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              {nearbyLabels[locale].home}
            </h3>
            <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
              {t('officialResourcesTitle')}
            </p>
            <div className="flex flex-col gap-2">
              <a href="https://www.turku.fi/en" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.turku')}
              </a>
              <a href="https://vta.meetsturku.fi/" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.archipelago')}
              </a>
              <a href="https://www.suomi.fi/frontpage" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.suomi')}
              </a>
              <a href="https://www.ymparisto.fi/en" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.ymparisto')}
              </a>
              <a href="https://www.visitfinland.com/en/" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.visitFinland')}
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3 text-sm mt-4 sm:mt-0">
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              {tt('guidesTitle')}
            </span>
            <a href={`${prefix}/nearby`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {nearbyLabels[locale].title}
            </a>
            {topicLinks.map((link) => (
              <a
                key={link.slug}
                href={`${prefix}/topics/${link.slug}`}
                style={{ color: 'var(--text-secondary)' }}
                className="hover:underline"
              >
                {link.title}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-sm mt-4 sm:mt-0">
            <a href={`${prefix}/privacy-policy`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('privacy')}
            </a>
            <a href={`${prefix}/terms-of-service`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('terms')}
            </a>
            <a href={`${prefix}/cookie-settings`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('cookies')}
            </a>
          </div>
        </div>

        <div
          className="pt-6 text-center text-sm space-y-4"
          style={{ borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)' }}
        >
          <p>{t('rights')}</p>
          <p className="text-xs max-w-3xl mx-auto leading-relaxed">{t('disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
