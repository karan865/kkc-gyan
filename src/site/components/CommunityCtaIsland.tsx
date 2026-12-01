import * as React from 'react';
import { BRAND } from '../lib/brand';

export const CommunityCtaIsland: React.FC = () => {
  const hasTelegram = Boolean(BRAND.telegramUrl);
  const hasWhatsapp = Boolean(BRAND.whatsappUrl);
  if (!hasTelegram && !hasWhatsapp) return null;

  return (
    <aside className="community-cta p-4 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface-2)] flex flex-wrap items-center justify-between gap-3 mt-4">
      <div>
        <p className="text-sm font-bold text-[var(--text)]">Get the daily quiz on Telegram / WhatsApp</p>
        <p className="text-xs text-[var(--text-2)]">Free daily practice sets and exam alerts — no spam.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {hasTelegram && (
          <a
            href={BRAND.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold bg-[#0088cc] text-white hover:opacity-90"
          >
            Join Telegram
          </a>
        )}
        {hasWhatsapp && (
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold bg-[#25D366] text-white hover:opacity-90"
          >
            Join WhatsApp
          </a>
        )}
      </div>
    </aside>
  );
};
