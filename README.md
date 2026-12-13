# Solana Long-Tail Radar

**Understand any Solana token in plain language — before you swap.**

A consumer web app for the CoinGecko **Long Tail** hackathon (Consumer Apps track, via Superteam Earn). Thousands of long-tail tokens live on Solana, and a newcomer has no easy way to answer two simple questions: *what is moving right now?* and *does this token look healthy enough to even consider?* This radar answers both in plain language (English + Bahasa Indonesia), using CoinGecko market data at its core and Solana on-chain data for verification.

**Read-only by design:** paste an address, never connect a wallet, never sign anything. No transactions, no seed phrases, no accounts.

## What it does

1. **SOL + network at a glance** — SOL price in USD and Indonesian Rupiah with 24h change (CoinGecko), plus live Solana network health, slot and epoch progress (Solana RPC).
2. **Trending right now** — the market's most-searched coins (CoinGecko trending), framed honestly: attention is not quality.
3. **Solana ecosystem movers** — long-tail Solana-ecosystem tokens (CoinGecko category markets) with search and Biggest / Gainers / Losers / Most-traded sorting. Each token gets a plain-language read ("Heating up", "Cooling off", "Steady", "Thin trading — careful") from a transparent heuristic over 24h move + trading activity.
4. **Pre-swap token check** — paste a Solana mint address: on-chain total supply, decimals and top-10 holder concentration (Solana RPC `getTokenSupply` + `getTokenLargestAccounts`), cross-checked against CoinGecko's contract lookup (`/coins/solana/contract/{address}`). Output is a checklist and a plain verdict, not jargon.
5. **Wallet peek (read-only)** — paste any public wallet address: SOL balance and token-account count (Solana RPC `getBalance` + `getTokenAccountsByOwner`), priced in USD + Rupiah via CoinGecko.
6. **Watchlist digest** — star tokens and get an on-demand plain-language summary of what moved (stored only in your browser's localStorage).

If the public CoinGecko API rate-limits the browser, the app switches to a **clearly labeled sample-data mode** (banner + badge) instead of breaking or faking live numbers.

## How to run

No build step, no dependencies, no API key required.

```bash
# Option A: any static server
python3 -m http.server 8000
# then open http://localhost:8000

# Option B: just open index.html in a browser
```

Optional: a free CoinGecko Demo API key raises rate limits. Copy `.env.example` for reference and set `window.CG_DEMO_KEY` before `app.js` loads (e.g. in a small inline script in your own deployment). **Never commit a real key.**

## How CoinGecko API is used

CoinGecko data drives every market-facing part of the product:

| Endpoint | Used for |
|---|---|
| `GET /simple/price?ids=solana&vs_currencies=usd,idr&include_24hr_change=true` | SOL price in USD + IDR, 24h change, wallet valuation |
| `GET /search/trending` | "Trending right now" cards |
| `GET /coins/markets?category=solana-ecosystem&…` | Solana ecosystem movers table, verdict heuristic, watchlist digest, ecosystem totals |
| `GET /coins/solana/contract/{mint}` | Pre-swap check: is this mint a known/listed token, its price, 24h change, market cap |

Attribution: "Data by CoinGecko" is shown on every data section and in the footer, linking to coingecko.com.

## How Solana is used

Solana on-chain data (public mainnet RPC, read-only JSON-RPC methods only) provides the verification layer CoinGecko alone can't:

| RPC method | Used for |
|---|---|
| `getHealth`, `getSlot`, `getEpochInfo` | Live network status in the hero |
| `getTokenSupply`, `getTokenLargestAccounts` | Pre-swap check: supply, decimals, top-10 holder concentration |
| `getBalance`, `getTokenAccountsByOwner` | Read-only wallet peek |

No wallet connection, no signing, no transactions — the Solana integration is deliberately paste-an-address read-only, which is the safest pattern for newcomers.

## Architecture

```
index.html   semantic layout, i18n hooks (EN / Bahasa Indonesia)
style.css    dark consumer UI, no frameworks, no CDN
app.js       data layer (CoinGecko REST + Solana JSON-RPC), rendering,
             verdict heuristic, watchlist (localStorage), sample-data fallback
.env.example optional CoinGecko Demo key reference (no real keys)
```

Vanilla HTML/CSS/JS on purpose: a judge can run it from the README in under a minute, and it deploys as-is to any static host (GitHub Pages, Vercel, Netlify).

## Hackathon fit (Long Tail — Consumer Apps)

- **Usefulness:** a real newcomer problem (long-tail tokens are where people get hurt) answered in one screen, no jargon, no ten-tab dashboard.
- **CoinGecko data at work:** four endpoints drive price, trending, ecosystem movers and contract verification — remove CoinGecko and there is no product.
- **Execution:** works end-to-end from a static file; graceful labeled fallback under rate limits.
- **Solana integration:** meaningful on-chain reads (supply, holder concentration, balances, network health), not a logo.
- **Design & demo:** bilingual EN/ID, plain-language verdicts, 3-minute story in `DEMO-SCRIPT.md`.
- Built during the hackathon window (from 1 Dec 2026) as a new project. AI coding tools were used, as officially encouraged by the listing.

## Screenshots

![Hero with live SOL price, Solana network health and CoinGecko trending](docs/screenshot-1-hero-trending.png)

![Solana ecosystem movers with plain-language verdicts](docs/screenshot-2-movers.png)

![Pre-swap token check for USDC: on-chain supply plus CoinGecko listing verdict](docs/screenshot-3-preswap-check.png)

![Read-only wallet peek priced in USD and Rupiah](docs/screenshot-4-wallet-peek.png)

## Disclaimer

Education tool, not financial advice. Verdicts are simple heuristics; always verify contract addresses from a project's official channels.
