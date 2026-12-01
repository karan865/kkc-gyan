# S26 — Optional anonymous progress sync across devices (no account, no personal data)

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 3 · Depends on: S14 · Size: M · Optional: needs owner approval (Cloudflare KV + Pages Functions)**

## Why

- All progress (attempts, revision, plans, mocks, streak) lives in one browser today.
- Clearing site data or switching phone loses it.
- The existing backup/restore in Settings is manual and easy to forget.

Here is an **optional** sync that keeps the "no login, no personal data" promise:

- the user gets a **sync code**;
- data is **encrypted on the device**;
- the server stores only an encrypted blob it cannot read.

## 👤 Owner inputs needed

- Approval for Cloudflare **KV** + Pages Functions (`OWNER_INPUTS.md` §C).
- Confirm the retention policy (default: delete blobs not updated for 12 months).

## Read before coding

- `src/engine/storage.ts`: `exportProgress()` / `importProgress()` (read only; reuse them, don't change them)
- `src/site/components/SettingsIsland.tsx` (backup UI), `src/site/layout/StorageBanner.tsx`
- Web Crypto API (PBKDF2/HKDF, AES-GCM), Cloudflare KV + Pages Functions docs

## Design

1. **Turn on sync** (Settings → "Sync across devices"):
   - generate a random **sync code**: 10 words from a fixed 2,048-word list (~110 bits);
   - show it once with "Copy" and "Save as text file", and warn: "Anyone with this code can read your progress; we cannot recover it."
2. **Keys** (client only):
   - `id = hex(SHA-256("id:" + code))`;
   - `key = PBKDF2(code, salt = "sync-v1", 200k iterations) → AES-GCM 256`.
3. **Upload:**
   - `blob = AES-GCM(key, iv, exportProgress())`;
   - `PUT /api/sync/<id>` with `{ v: 1, iv, ciphertext, updatedAt }`;
   - max 1 MB;
   - rate limit.
4. **Server** (`functions/api/sync/[id].ts`):
   - GET / PUT / DELETE on KV key `sync:<id>`;
   - validate the size and JSON shape;
   - no logging of bodies;
   - `Cache-Control: no-store`;
   - `id` must be 64 hex characters.
5. **Restore on a new device:** enter the code → GET → decrypt → `importProgress()`.
   - Conflict rule: if local data is not empty, ask "Merge (keep newest per item)" or "Replace". If `importProgress` can't merge, offer "Replace" only + automatic local backup download first.
6. **Auto-sync:** after each practice/mock/quiz completion (debounced 30 s) and on app start (pull if the server copy is newer).
7. **Turn off:** DELETE the server blob + forget the code locally.

## Tasks

1. 👤 Owner creates the KV namespace and binds it (exact steps).
2. `src/site/lib/sync/` (code generation, key derivation, encrypt/decrypt) + `tests/sync.test.ts`:
   - round-trip;
   - wrong code fails;
   - tampered ciphertext fails;
   - the same code gives the same id.
3. Pages Function with validation + rate limit.
4. Settings UI (enable, show code, restore, turn off) + status indicator ("Synced 2 min ago").
5. Privacy policy update: what is stored (encrypted blob only), retention, how to delete.
6. Manual test: device A (Chrome) → enable → practise → device B (another browser) → restore → the same stats.

## Do NOT

- No email, phone, name, IP or analytics on sync calls. No server-side decryption.
- No change to engine storage keys or formats. Use `exportProgress` / `importProgress` only.

## Acceptance criteria (tick here)

- [ ] Owner approval + KV bound.
- [ ] Crypto module + tests pass; the server never sees plaintext (show the stored KV value in the report).
- [ ] Enable / auto-sync / restore / turn-off work across two browsers.
- [ ] Privacy policy updated; check / test / build / seo:check / links:check pass. Screenshots of the Settings sync UI.

## Report back

Rules §15 format.
