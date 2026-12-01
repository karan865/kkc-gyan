import { BRAND } from './brand';

export interface ShareCardOptions {
  examName: string;
  testName: string;
  score: string;
  accuracy: string;
  time: string;
  pagePath: string;
  playerName?: string;
}

/**
 * Draw a 1080x1350 PNG share card on an offscreen canvas using only fonts
 * already loaded on the page. No personal data is stored.
 */
export async function renderShareCard(opts: ShareCardOptions): Promise<Blob> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Purple gradient background (V2 theme)
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#1e1b4b');
  grad.addColorStop(0.5, '#4c1d95');
  grad.addColorStop(1, '#6d28d9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative circles
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.beginPath();
  ctx.arc(W - 120, 180, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(140, H - 160, 220, 0, Math.PI * 2);
  ctx.fill();

  const font = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  // Brand header
  ctx.textBaseline = 'top';
  ctx.font = `800 54px ${font}`;
  ctx.fillStyle = '#ffffff';
  const part0 = BRAND.logo[0];
  const part1 = BRAND.logo[1];
  const w0 = ctx.measureText(part0 + ' ').width;
  ctx.fillText(part0, 80, 80);
  ctx.fillStyle = '#c4b5fd';
  ctx.fillText(part1, 80 + w0, 80);

  // Exam badge
  ctx.font = `600 32px ${font}`;
  ctx.fillStyle = '#ddd6fe';
  ctx.fillText(opts.examName.toUpperCase(), 80, 175);

  // Test name
  ctx.font = `700 52px ${font}`;
  ctx.fillStyle = '#ffffff';
  const testLines = wrapText(ctx, opts.testName, W - 160);
  let y = 235;
  for (const line of testLines.slice(0, 2)) {
    ctx.fillText(line, 80, y);
    y += 66;
  }

  // Optional player name (never stored)
  const cleanName = opts.playerName?.trim().slice(0, 24);
  if (cleanName) {
    ctx.font = `600 34px ${font}`;
    ctx.fillStyle = '#e9d5ff';
    ctx.fillText(`Attempted by ${cleanName}`, 80, y + 18);
  }

  // Stats card
  const cardY = 470;
  const cardH = 440;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  roundRect(ctx, 80, cardY, W - 160, cardH, 32);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const stats: Array<[string, string]> = [
    ['SCORE', opts.score],
    ['ACCURACY', opts.accuracy],
    ['TIME', opts.time],
  ];

  stats.forEach(([label, value], idx) => {
    const rowY = cardY + 56 + idx * 124;
    ctx.font = `600 28px ${font}`;
    ctx.fillStyle = '#ddd6fe';
    ctx.fillText(label, 130, rowY);

    ctx.font = `800 56px ${font}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(value, 130, rowY + 38);
  });

  // Motivating line
  ctx.font = `800 58px ${font}`;
  ctx.fillStyle = '#fde047';
  ctx.fillText('Beat my score!', 80, 990);

  // Footer URL + path
  ctx.font = `500 30px ${font}`;
  ctx.fillStyle = '#e9d5ff';
  const cleanPath = opts.pagePath.startsWith('/') ? opts.pagePath : `/${opts.pagePath}`;
  ctx.fillText(`${BRAND.siteUrl}${cleanPath}`, 80, H - 120);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to export share card PNG'));
    }, 'image/png');
  });
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
