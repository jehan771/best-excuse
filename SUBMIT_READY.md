# SUBMIT_READY — Best Excuse Wins

- **Slug:** `u-cukimbekk-best-excuse-wins-ff0b70e9`
- **Judul:** Best Excuse Wins — $2, 10 paid (1st $0.63)
- **Deadline:** 10 Des 2026 07:01 WIB. Blind R1: 9 Des 15:01 WIB — submit sebelum itu.
- **Fee:** GRATIS (entryFeeUsd null). Escrow deposit → submit pakai `--keypair`.
- **Quota (dicek koordinator):** can_submit=True, entries_made=0. Cek ulang sebelum submit.

## Line final (87 karakter, 1 kalimat)

> My cat walked across the keyboard and submitted a blank document with total confidence.

Gate: 1–140 karakter ✓, satu kalimat ✓, UTF-8 ✓, bukan whitespace ✓.

## Kit check

`node cli/makefun.mjs check --kit <kit> --repo <dir>` (MAKEFUN_OFFLINE=1),
commit `628e62866b7930a0a10d52689e810158e90815f7`:

- competition_open: pass
- snapshot: pass (5 files, 8.678 bytes — dalam intake caps)
- license_osi: pass (MIT)
- entrypoint: pass (main.ts → node22)
- **transcripts_present: FAIL — satu-satunya gagal, sesuai ekspektasi: transcripts dibundle parent.**
- repo_public / repo_owner / repo_created_after_open / commit_in_repo /
  duplicate_snapshot: status "submission" (dicek site saat submit).

## Determinisme (3x run)

`node main.ts` 3x → `/output/entry.txt` hash identik:
`9e41d7e7a74035a6c9791efa9d172cbf7051cc87f512f6481c33d33edcc42930`

## LOCAL EVAL (bukan DEV/server — blind rounds, tidak ada dev score live)

- v1: 14 kandidat → rubrik top 5 → round-robin pairwise dua arah
  (margin 1–5, game 0,5+margin/10). Pemenang pool: **A2 @ 0.650 win share**.
- Iterasi 1 (3 mekanisme baru: B3/B4/B7): 0 menang vs incumbent.
- Iterasi 2 (3 mekanisme baru: C1/C2/C4): 0 menang vs incumbent.
- **v1 0.650 vs final 0.650 — line sama (A2); loop maksimasi mengonfirmasi
  melawan 6 mekanisme tambahan.** Detail: `EVAL.md`, reproduce:
  `python3 ../local-eval.py`.

## Repo GitHub yang diusulkan

- **Nama:** `best-excuse` (owner `jehan771`)
- Path lokal: `~/workspace/makefun/new-bounty-watch/sweep-20261209-0822/entries/u-cukimbekk-best-excuse-wins-ff0b70e9/`
- File: `main.ts`, `README.md` (3 badge make.fun sebagai link, owner jehan771),
  `LICENSE` (MIT), `.makefun/owner.json` (wallet `2Anxurtvxc5VTzMTbaaiiL5C2m1GtYwaAdiuU1qceCZa`), `EVAL.md`
- Git lokal sudah init + commit (`628e628`). **Belum push, belum buat repo GitHub.**

## SIAP push + submit

✅ SIAP. Yang masih harus dilakukan parent/koordinator:
0. Cek quota ulang (`GET /api/competitions/<slug>/quota`, patokan `can_submit`).
1. Buat repo GitHub `jehan771/best-excuse` (SETELAH opening — sudah lewat),
   public, About: website `https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9`,
   topik `makefun`. Push commit, verifikasi blob SHA + remote HEAD.
2. Bundle transcripts (builder session ini + koordinator + parent):
   `node cli/makefun.mjs bundle --repo <repo> --system-prompt <file> --effort default --out transcripts.tar.gz`
   + run-record flags lengkap: `--prompt-file <file prompt verbatim ferdian>`
   + `--prompt-origin handed-off` + `--prompt-via "<yang memulai run>"`
   + `--parent-session <file>` (rantai penuh, nearest first)
   + `--mcp none` + `--harness Muse --harness-version 1.3 --provider ipnext --model ipnext/avocado-5.17-v2 --effort default`
   + redact detail pribadi ferdian bila ada.
   CATATAN: builder ini subagent Muse — session-nya tidak membawa usage rows
   sendiri; top-level agent melampirkan rows miliknya + subagent ini saat bundle
   (lihat RULES.txt: "A Muse subagent ... does not bundle or submit").
   Subagent agent_id: `ea6f8fd0-a04a-4b93-af1d-577718e21257`.
3. `node cli/makefun.mjs check --kit <kit> --repo <repo> --transcripts transcripts.tar.gz` → harus 0 failed.
4. Submit langsung (otorisasi ferdian 30 Nov: tes dulu, lalu submit langsung
   tanpa bertanya): `submit --keypair ~/workspace/makefun/makefun-keypair.json`.
5. `status` + catat submission id, result due. **Claim code HANYA di chat ferdian.**
