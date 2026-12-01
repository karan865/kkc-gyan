export interface FitBlobResult<T> {
  blob: T;
  sizeKB: number;
  quality: number;
  width: number;
  height: number;
  withinRange: boolean;
}

/**
 * Binary-searches JPEG quality between 0.98 and 0.30 to fit `[minKB, maxKB]`.
 * If still above `maxKB` at q=0.30, scales dimensions down by 10% up to 3 times.
 */
export async function fitImageToKB<T extends { size: number }>(
  encode: (width: number, height: number, quality: number) => Promise<T>,
  width: number,
  height: number,
  minKB: number,
  maxKB: number,
): Promise<FitBlobResult<T>> {
  let w = width;
  let h = height;

  for (let scaleStep = 0; scaleStep < 4; scaleStep++) {
    let low = 0.3;
    let high = 0.98;
    let bestBlob = await encode(w, h, high);
    let bestQ = high;

    if (bestBlob.size / 1024 <= maxKB) {
      const sizeKB = Number((bestBlob.size / 1024).toFixed(1));
      return {
        blob: bestBlob,
        sizeKB,
        quality: bestQ,
        width: w,
        height: h,
        withinRange: sizeKB >= minKB && sizeKB <= maxKB,
      };
    }

    for (let iter = 0; iter < 8; iter++) {
      const mid = Number(((low + high) / 2).toFixed(3));
      const candidate = await encode(w, h, mid);
      const kb = candidate.size / 1024;
      if (kb <= maxKB) {
        bestBlob = candidate;
        bestQ = mid;
        low = mid;
        if (kb >= minKB) break;
      } else {
        high = mid;
      }
    }

    const finalKB = Number((bestBlob.size / 1024).toFixed(1));
    if (finalKB <= maxKB) {
      return {
        blob: bestBlob,
        sizeKB: finalKB,
        quality: bestQ,
        width: w,
        height: h,
        withinRange: finalKB >= minKB && finalKB <= maxKB,
      };
    }

    w = Math.max(100, Math.round(w * 0.9));
    h = Math.max(100, Math.round(h * 0.9));
  }

  const fallback = await encode(w, h, 0.3);
  const fallbackKB = Number((fallback.size / 1024).toFixed(1));
  return {
    blob: fallback,
    sizeKB: fallbackKB,
    quality: 0.3,
    width: w,
    height: h,
    withinRange: fallbackKB >= minKB && fallbackKB <= maxKB,
  };
}
