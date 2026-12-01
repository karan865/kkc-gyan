import { describe, it, expect } from 'vitest';
import { fitImageToKB } from '../src/site/lib/imageFit';

describe('imageFit', () => {
  it('finds a quality within [minKB, maxKB] via binary search', async () => {
    const mockEncode = async (w: number, h: number, q: number) => ({
      size: Math.round((w * h * q) / 1500) * 1024,
    });
    const res = await fitImageToKB(mockEncode, 350, 450, 20, 50);
    expect(res.withinRange).toBe(true);
    expect(res.sizeKB).toBeGreaterThanOrEqual(20);
    expect(res.sizeKB).toBeLessThanOrEqual(50);
  });

  it('scales dimensions down when q=0.30 is still above maxKB', async () => {
    const mockEncode = async (w: number, h: number, q: number) => ({
      size: Math.round((w * h * q) / 800) * 1024,
    });
    const res = await fitImageToKB(mockEncode, 350, 450, 20, 50);
    expect(res.width).toBeLessThan(350);
    expect(res.sizeKB).toBeLessThanOrEqual(50);
  });
});
