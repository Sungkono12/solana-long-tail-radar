# Superteam Earn submission draft — Long Tail: Consumer Apps with CoinGecko Data

> Listing: https://superteam.fun/earn/listing/long-tail-consumer-apps-with-coingecko-data/
> Deadline (per tracker): 2026-12-15 23:59 UTC = 2026-12-16 06:59 WIB. Results announced 22 Dec.
> Fill ONLY the three placeholders below before submitting. Everything else is ready to paste.

**Placeholders to fill (user-only steps):**
- `{{PUBLIC_REPO_URL}}` — public GitHub repo under sungkono12
- `{{DEMO_VIDEO_URL}}` — YouTube/Loom/X video ≤ 3 minutes, viewable by anyone with the link
- `{{LIVE_APP_URL}}` — live demo link (e.g. GitHub Pages from the same repo). Listing asks for a live app/demo link; if truly impossible, link the repo.
- Superteam Earn account: submit while logged in as the user's own account.

---

## Title

Solana Long-Tail Radar — understand any Solana token in plain language, before you swap

## Description (paste into Superteam Earn)

**The problem.** Solana's long tail is where newcomers get hurt. Thousands of tokens, ten-tab dashboards, and no plain answer to the only two questions that matter: *what is moving right now?* and *does this token look healthy enough to even consider?*

**The product.** Solana Long-Tail Radar is a consumer web app (English + Bahasa Indonesia) that turns CoinGecko market data and Solana on-chain data into one clear screen:

- **SOL + network at a glance** — SOL in USD and Indonesian Rupiah with 24h change, plus live Solana health, slot and epoch.
- **Trending right now** — CoinGecko trending coins, framed honestly: attention is not quality.
- **Solana ecosystem movers** — long-tail ecosystem tokens with search and Biggest / Gainers / Losers / Most-traded sorting, each with a plain-language read ("Heating up", "Cooling off", "Steady", "Thin trading — careful").
- **Pre-swap token check** — paste a mint address and get on-chain supply, decimals and top-10 holder concentration, cross-checked against CoinGecko's contract lookup, ending in a plain verdict.
- **Wallet peek (read-only)** — paste any public wallet address for SOL balance + token accounts priced in USD/IDR.
- **Watchlist digest** — star tokens, get an on-demand plain-language summary of what moved.

**Read-only by design.** No wallet connection, no signing, no transactions, no accounts — paste an address and read. That is the safest possible pattern for the newcomers this track is about, and the app says so on screen.

**How CoinGecko API is used (core, not decoration).** Four endpoints drive the product: `/simple/price` (SOL USD/IDR + wallet valuation), `/search/trending` (trending cards), `/coins/markets?category=solana-ecosystem` (movers, verdicts, digest, ecosystem totals), and `/coins/solana/contract/{mint}` (pre-swap verification). Remove CoinGecko and there is no product. Data is attributed on every section. If the public API rate-limits, the app shows a clearly labeled sample-data mode rather than breaking or faking numbers. An optional free Demo key is supported via `.env.example`; no key is committed.

**How Solana is used.** Public mainnet RPC, read-only methods only: `getHealth`/`getSlot`/`getEpochInfo` for network status, `getTokenSupply`/`getTokenLargestAccounts` for holder-concentration checks, `getBalance`/`getTokenAccountsByOwner` for the wallet peek. This is the verification layer market data alone can't provide.

**Execution.** Vanilla HTML/CSS/JS, zero build step, zero dependencies — a judge can run it from the README in under a minute (`python3 -m http.server`), and it deploys as-is to any static host. Built new during the hackathon window with AI coding tools, as the listing encourages.

**Links**
- Live app: {{LIVE_APP_URL}}
- Public repo: {{PUBLIC_REPO_URL}}
- Demo video (≤3 min): {{DEMO_VIDEO_URL}}

Not financial advice — an education and safety tool for people meeting the long tail for the first time.

---

## Ringkasan Bahasa Indonesia (untuk user, bukan untuk ditempel)

**Solana Long-Tail Radar** adalah aplikasi web konsumen dwibahasa (Inggris + Indonesia) untuk track Consumer Apps hackathon CoinGecko Long Tail. Fungsinya: membantu pemula memahami token Solana long-tail dengan bahasa sederhana sebelum swap — tren pasar, pergerakan token ekosistem Solana dengan "bacaan sederhana", pemeriksaan token sebelum swap (supply + konsentrasi holder on-chain, dicek silang ke CoinGecko), intip wallet read-only dalam USD/Rupiah, dan ringkasan watchlist. Sepenuhnya read-only: tanpa connect wallet, tanpa tanda tangan, tanpa transaksi, tanpa modal. Data CoinGecko adalah inti produk (4 endpoint), Solana RPC publik adalah lapisan verifikasi on-chain. Tinggal tiga langkah milik user: push repo publik, rekam video demo ≤3 menit (naskah siap di DEMO-SCRIPT.md), lalu submit di Superteam Earn sebelum 16 Des 06:59 WIB. Tidak ada jaminan menang — hadiah USDC hanya untuk juara 1–3 (3.000/2.000/1.250), juara 4–5 hanya paket API.
