# S12 — Photo & signature resizer (exam presets, 100% in the browser)

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 1 · Depends on: S05 (can run any time after it) · Size: M**

## Why

These are the lowest-KD keywords in the entire export, and the need comes back every form season. Every applicant must upload a correctly sized photo and signature, so a working tool earns visits, trust and natural backlinks.

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc sign resize" | 8,100 | 5 |
| "ssc signature resize" | 6,600 | 5 |
| "ssc signature size" | 4,400 | 4 |
| "ssc photo resize" | 3,600 | 4 |

## 👤 Owner inputs needed

- The official photo/signature specifications for SSC (and JPSC) from the current notices (`OWNER_INPUTS.md` §B): size in KB, dimensions (cm or px), format, background, other rules (e.g. date on photo, no cap/glasses).
- Until they are verified, presets are marked "unverified", the page shows "check the official notice", and the pages are `noindex`.

## Read before coding

- Keyword plan: `SSC/SSC_PAGE_PLAN.md` §5 Tools (`/tools/photo-signature-resizer/ssc/`); `SSC/04_ssc_tools_typing-and-photo.csv`
- `src/site/content/*`, `src/site/lib/routes.ts`, `src/data/exams/*` (`toolPresets.photo`), `public/_headers` (`Permissions-Policy: camera=()` blocks camera capture; see Task 3)

## Pages

| URL | Main keyword | Preset |
|---|---|---|
| `/tools/photo-signature-resizer/` | photo signature resizer for govt exam forms | chooser + custom size |
| `/tools/photo-signature-resizer/ssc/` | ssc photo / signature resize | `ssc` |
| `/tools/photo-signature-resizer/jpsc/` | jpsc photo signature size | `jpsc` |

Files:

- `src/pages/tools/photo-signature-resizer/index.astro`
- `src/pages/tools/photo-signature-resizer/[preset].astro`

## Tasks

### 1. Presets: `src/data/tools/photo.ts`

```ts
interface ImageSpec {
  widthCm?: number; heightCm?: number;   // as written in the notice
  widthPx?: number; heightPx?: number;   // output pixels (derive from cm at 200–300 dpi only if the notice gives no px)
  minKB: number; maxKB: number;
  format: 'jpg' | 'jpeg';
  background?: string;                   // e.g. 'plain white/light'
  notes?: string[];                      // e.g. 'photo should not be older than 3 months'
}
export interface PhotoPreset {
  id: string; label: string; exams: string[];
  photo: ImageSpec; signature: ImageSpec;
  verified: boolean; source?: { label: string; url?: string; checkedOn: string };
}
```

Add presets `ssc` and `jpsc` (verified values only), plus `custom` (user enters KB range and size).

### 2. Island `src/site/components/tools/ImageResizer.tsx` (`client:visible`, no libraries)

- **Two tabs:** Photo · Signature, each with the preset's spec shown at the top.
- **Input:** file picker (`accept="image/*"`) and drag-and-drop. Read with `createImageBitmap` / `<img>` + `URL.createObjectURL`. Handle HEIC gracefully: show "please convert to JPG" if decoding fails.
- **Crop:** fixed aspect ratio from the spec.
  - Canvas viewport; drag to move (pointer events, touch included); zoom slider; rotate 90°.
  - Buttons "Fit" and "Fill".
- **Signature extras** (optional toggles):
  - "Clean background" (grayscale + contrast + threshold, so paper becomes white and ink dark);
  - "Trim whitespace".
- **Photo extras** (optional, only if the preset says it is required):
  - "Add name & date" strip at the bottom (text inputs; date defaults to today).
- **Output algorithm:**
  1. Draw the crop to a canvas at the target px size (white background fill first).
  2. Encode with `canvas.toBlob('image/jpeg', q)`, binary-searching `q` between 0.98 and 0.30 until `minKB ≤ size ≤ maxKB`.
  3. If still > `maxKB` at q 0.30, scale the dimensions down 10% (not below the spec minimum) and retry.
  4. If < `minKB` at q 0.98, scale up within the spec, else explain why it is small (very plain image) and offer "add a light border".
  5. Put this in a pure-ish helper `src/site/lib/imageFit.ts`. Unit-test the search logic with a mocked encoder (`tests/imageFit.test.ts`).
- **Result:**
  - preview at real size, final KB and px;
  - ✅/❌ against every spec line;
  - "Download" (`photo_<preset>.jpg` / `signature_<preset>.jpg`);
  - optional "Download both".
- **Privacy:** state clearly "Your photo never leaves your device" (true: no network calls). Revoke object URLs. Clear on reset.
- Works offline (PWA) and at 390 px.

### 3. Camera capture (optional)

`public/_headers` has `Permissions-Policy: camera=()`, which blocks the camera.

- **Do not** loosen it site-wide.
- If you add "Take photo" (`<input capture="user">`): the file input with `capture` works without the Permissions-Policy camera grant on most mobile browsers. Verify on Android Chrome.
- If it needs the grant, skip the feature and log the decision.

### 4. Page content (static, below the tool)

1. H1 "SSC Photo & Signature Resizer — Resize to the Exact KB & Size (Free)".
2. Spec table from the preset (verified) + source link + last checked date.
3. Step-by-step: how to click a good photo, how to sign (black ink, white paper), how to use the tool.
4. Common rejection reasons (original; general advice, plus specific rules only if verified).
5. FAQ: "What is the SSC photo size in KB?", "What is the signature size?", "Is it safe?" (answers from the verified spec).
6. Related: how to apply (S18), exam hubs, eligibility.
7. Gate: noindex until the preset is verified.

### 5. Links

- `/tools/` hub card.
- Header Tools menu.
- Exam hubs and (later) how-to-apply pages link the matching preset (`toolPresets.photo`).

## Do NOT

- No upload to any server, no analytics on images, no third-party image libraries.
- No guessed spec values.

## Acceptance criteria (tick here)

- [x] Presets (`ssc`, `jpsc`, `custom`). Unverified values listed in PROGRESS.
- [x] Resizer works for photo and signature: crop, size fit within the KB range, download. Tested with a large (5 MB) JPG, a PNG, a tiny image and a portrait phone photo.
- [x] `imageFit` tests pass. No network requests while using the tool (DevTools screenshot).
- [x] Pages generated, static content visible, `seo:check` passes. Tools menu updated.
- [x] check / test / build pass. Screenshots (desktop + mobile, crop + result).

## Report back

Rules §15 format.
