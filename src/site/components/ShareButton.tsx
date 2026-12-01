import React, { useState } from 'react';
import { BRAND } from '../lib/brand';
import { renderShareCard } from '../lib/shareCard';

export interface ShareButtonProps {
  examName: string;
  testName: string;
  score: string;
  accuracy: string;
  time: string;
  pagePath: string;
  campaign: 'quiz' | 'practice' | 'mock';
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  examName,
  testName,
  score,
  accuracy,
  time,
  pagePath,
  campaign,
}) => {
  const [playerName, setPlayerName] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleShare = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const blob = await renderShareCard({
        examName,
        testName,
        score,
        accuracy,
        time,
        pagePath,
        playerName,
      });
      const file = new File([blob], `${campaign}-result.png`, { type: 'image/png' });
      const cleanPath = pagePath.startsWith('/') ? pagePath : `/${pagePath}`;
      const shareUrl = `${BRAND.siteUrl}${cleanPath}?utm_source=share&utm_medium=card&utm_campaign=${campaign}`;
      const shareText = `I scored ${score} (${accuracy}) on ${testName} (${examName}) on ${BRAND.name}. Beat my score! ${shareUrl}`;

      if (typeof navigator !== 'undefined' && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${examName} — ${testName}`,
          text: shareText,
          url: shareUrl,
        });
        setStatus('Shared!');
        return;
      }

      // Fallback: download PNG + copy share text
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${campaign}-result.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        setStatus('Card downloaded & link copied!');
      } else {
        setStatus('Card downloaded!');
      }
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        setStatus('Could not share right now.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="share-card-box" style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
      <input
        type="text"
        value={playerName}
        onChange={(e) => setPlayerName(e.target.value)}
        placeholder="First name (optional, not saved)"
        maxLength={24}
        aria-label="Optional first name for share card"
        style={{
          padding: '0.45rem 0.7rem',
          borderRadius: '0.5rem',
          border: '1px solid var(--border, #d1d5db)',
          fontSize: '0.9rem',
        }}
      />
      <button
        type="button"
        onClick={handleShare}
        disabled={busy}
        className="btn-primary"
        style={{
          padding: '0.5rem 1rem',
          borderRadius: '0.5rem',
          background: 'var(--brand, #6d28d9)',
          color: '#fff',
          border: 'none',
          fontWeight: 600,
          cursor: busy ? 'wait' : 'pointer',
        }}
      >
        {busy ? 'Generating card…' : 'Share Result Card'}
      </button>
      {status && (
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted, #4b5563)' }} role="status">
          {status}
        </span>
      )}
    </div>
  );
};
