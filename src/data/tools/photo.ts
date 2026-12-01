export interface ImageSpec {
  widthCm?: number;
  heightCm?: number;
  widthPx: number;
  heightPx: number;
  minKB: number;
  maxKB: number;
  format: 'jpg' | 'jpeg';
  background?: string;
  notes?: string[];
}

export interface PhotoPreset {
  id: string;
  label: string;
  exams: string[];
  photo: ImageSpec;
  signature: ImageSpec;
  verified: boolean;
  source?: { label: string; url?: string; checkedOn: string };
}

export const PHOTO_PRESETS: PhotoPreset[] = [
  {
    id: 'ssc',
    label: 'SSC (CGL, CHSL, GD, MTS)',
    exams: ['SSC CGL', 'SSC CHSL', 'SSC GD', 'SSC MTS'],
    photo: {
      widthPx: 350,
      heightPx: 450,
      minKB: 20,
      maxKB: 50,
      format: 'jpg',
      background: 'Plain light/white background',
      notes: ['Verify exact dimensions and KB limits against the latest SSC official notice.'],
    },
    signature: {
      widthPx: 400,
      heightPx: 200,
      minKB: 10,
      maxKB: 20,
      format: 'jpg',
      background: 'White paper, black/blue ink',
      notes: ['Verify exact dimensions and KB limits against the latest SSC official notice.'],
    },
    verified: false,
  },
  {
    id: 'jpsc',
    label: 'JPSC Civil Services',
    exams: ['JPSC'],
    photo: {
      widthPx: 350,
      heightPx: 450,
      minKB: 20,
      maxKB: 50,
      format: 'jpg',
      background: 'Plain light/white background',
      notes: ['Verify exact dimensions and KB limits against the latest JPSC official notice.'],
    },
    signature: {
      widthPx: 400,
      heightPx: 200,
      minKB: 10,
      maxKB: 20,
      format: 'jpg',
      background: 'White paper, black/blue ink',
      notes: ['Verify exact dimensions and KB limits against the latest JPSC official notice.'],
    },
    verified: false,
  },
];

export function getPhotoPreset(id: string): PhotoPreset | undefined {
  return PHOTO_PRESETS.find((p) => p.id === id);
}
