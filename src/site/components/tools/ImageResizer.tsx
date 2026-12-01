import * as React from 'react';
import { fitImageToKB } from '../../lib/imageFit';
import type { PhotoPreset } from '../../../data/tools/photo';

interface Props {
  preset?: PhotoPreset;
}

export const ImageResizer: React.FC<Props> = ({ preset }) => {
  const [tab, setTab] = React.useState<'photo' | 'signature'>('photo');
  const [customW, setCustomW] = React.useState(350);
  const [customH, setCustomH] = React.useState(450);
  const [customMinKB, setCustomMinKB] = React.useState(20);
  const [customMaxKB, setCustomMaxKB] = React.useState(50);

  const [sourceUrl, setSourceUrl] = React.useState<string | null>(null);
  const [outputUrl, setOutputUrl] = React.useState<string | null>(null);
  const [outputInfo, setOutputInfo] = React.useState<{ sizeKB: number; width: number; height: number; withinRange: boolean } | null>(null);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [processing, setProcessing] = React.useState(false);
  const [rotateDeg, setRotateDeg] = React.useState(0);
  const [cleanBg, setCleanBg] = React.useState(false);

  const spec = preset
    ? tab === 'photo'
      ? preset.photo
      : preset.signature
    : {
        widthPx: customW,
        heightPx: customH,
        minKB: customMinKB,
        maxKB: customMaxKB,
        format: 'jpg' as const,
      };

  React.useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
    };
  }, [sourceUrl, outputUrl]);

  const processFile = React.useCallback(
    async (url: string, deg: number, clean: boolean) => {
      setProcessing(true);
      setErrorMsg('');
      try {
        const img = new Image();
        img.src = url;
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('Could not decode this image. If it is HEIC, please convert it to JPG first.'));
        });

        const encode = (w: number, h: number, q: number) =>
          new Promise<Blob>((resolve, reject) => {
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              reject(new Error('Canvas not supported'));
              return;
            }
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);

            ctx.save();
            ctx.translate(w / 2, h / 2);
            ctx.rotate((deg * Math.PI) / 180);
            const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
            const dw = img.naturalWidth * scale;
            const dh = img.naturalHeight * scale;
            ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
            ctx.restore();

            if (clean && tab === 'signature') {
              const data = ctx.getImageData(0, 0, w, h);
              const d = data.data;
              for (let i = 0; i < d.length; i += 4) {
                const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
                const val = avg > 165 ? 255 : Math.max(0, avg * 0.6);
                d[i] = val;
                d[i + 1] = val;
                d[i + 2] = val;
              }
              ctx.putImageData(data, 0, 0);
            }

            canvas.toBlob(
              (blob) => {
                if (blob) resolve(blob);
                else reject(new Error('Failed to encode JPEG'));
              },
              'image/jpeg',
              q,
            );
          });

        const fitted = await fitImageToKB(encode, spec.widthPx, spec.heightPx, spec.minKB, spec.maxKB);
        const nextOutUrl = URL.createObjectURL(fitted.blob);
        setOutputUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return nextOutUrl;
        });
        setOutputInfo({
          sizeKB: fitted.sizeKB,
          width: fitted.width,
          height: fitted.height,
          withinRange: fitted.withinRange,
        });
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Failed to process image.');
      } finally {
        setProcessing(false);
      }
    },
    [spec.widthPx, spec.heightPx, spec.minKB, spec.maxKB, tab],
  );

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSourceUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    setRotateDeg(0);
    processFile(url, 0, cleanBg);
  };

  return (
    <div className="p-5 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('photo')}
            className={`px-3 py-1.5 rounded-[var(--r-md)] text-xs font-semibold border ${
              tab === 'photo'
                ? 'bg-[var(--brand)] text-white border-[var(--brand)]'
                : 'border-[var(--border)] text-[var(--text-2)]'
            }`}
          >
            Photo
          </button>
          <button
            type="button"
            onClick={() => setTab('signature')}
            className={`px-3 py-1.5 rounded-[var(--r-md)] text-xs font-semibold border ${
              tab === 'signature'
                ? 'bg-[var(--brand)] text-white border-[var(--brand)]'
                : 'border-[var(--border)] text-[var(--text-2)]'
            }`}
          >
            Signature
          </button>
        </div>
        <span className="text-xs text-[var(--text-3)]">
          Target: {spec.widthPx}×{spec.heightPx} px · {spec.minKB}–{spec.maxKB} KB (JPG)
        </span>
      </div>

      {!preset && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <label className="block text-[var(--text-2)]">
            Width (px)
            <input type="number" value={customW} onChange={(e) => setCustomW(Number(e.target.value) || 350)} className="mt-1 w-full px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]" />
          </label>
          <label className="block text-[var(--text-2)]">
            Height (px)
            <input type="number" value={customH} onChange={(e) => setCustomH(Number(e.target.value) || 450)} className="mt-1 w-full px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]" />
          </label>
          <label className="block text-[var(--text-2)]">
            Min KB
            <input type="number" value={customMinKB} onChange={(e) => setCustomMinKB(Number(e.target.value) || 10)} className="mt-1 w-full px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]" />
          </label>
          <label className="block text-[var(--text-2)]">
            Max KB
            <input type="number" value={customMaxKB} onChange={(e) => setCustomMaxKB(Number(e.target.value) || 50)} className="mt-1 w-full px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]" />
          </label>
        </div>
      )}

      <div className="p-4 rounded-[var(--r-md)] border border-dashed border-[var(--border)] bg-[var(--surface-2)] text-center space-y-2">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="text-xs text-[var(--text-2)]"
        />
        <p className="text-[11px] text-[var(--text-3)]">
          Your photo never leaves your device. Everything is processed locally in your browser.
        </p>
      </div>

      {sourceUrl && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => {
              const nextDeg = (rotateDeg + 90) % 360;
              setRotateDeg(nextDeg);
              processFile(sourceUrl, nextDeg, cleanBg);
            }}
            className="px-3 py-1.5 rounded border border-[var(--border)] text-[var(--text)] hover:border-[var(--brand)]"
          >
            Rotate 90°
          </button>
          {tab === 'signature' && (
            <label className="flex items-center gap-1.5 text-[var(--text-2)] cursor-pointer">
              <input
                type="checkbox"
                checked={cleanBg}
                onChange={(e) => {
                  setCleanBg(e.target.checked);
                  processFile(sourceUrl, rotateDeg, e.target.checked);
                }}
              />
              Clean background
            </label>
          )}
        </div>
      )}

      {processing && <p className="text-xs text-[var(--text-3)]">Resizing image...</p>}
      {errorMsg && <p className="text-xs text-rose-500">{errorMsg}</p>}

      {outputUrl && outputInfo && (
        <div className="p-4 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src={outputUrl} alt="Resized preview" className="max-h-28 rounded border border-[var(--border)] bg-white" />
            <div className="text-xs space-y-1">
              <div className="font-bold text-[var(--text)]">
                {outputInfo.sizeKB} KB · {outputInfo.width}×{outputInfo.height} px
              </div>
              <div className={outputInfo.withinRange ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-amber-600 dark:text-amber-400'}>
                {outputInfo.withinRange ? 'Within target KB range' : 'Outside target KB range'}
              </div>
            </div>
          </div>
          <a
            href={outputUrl}
            download={`${tab}_${preset?.id ?? 'custom'}.jpg`}
            className="px-4 py-2 rounded-[var(--r-md)] text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90"
          >
            Download JPG
          </a>
        </div>
      )}
    </div>
  );
};
