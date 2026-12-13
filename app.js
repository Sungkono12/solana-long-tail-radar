"use strict";
/* Solana Long-Tail Radar — read-only consumer app.
   Market data: CoinGecko public API (no key required; optional demo key via
   window.CG_DEMO_KEY). On-chain data: Solana public RPC (read-only methods).
   No wallet connection, no signing, no transactions — ever. */

const CG_BASE = "https://api.coingecko.com/api/v3";
const SOLANA_RPC = "https://api.mainnet-beta.solana.com";
const SPL_TOKEN_PROGRAM = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";

const state = {
  lang: localStorage.getItem("radar-lang") || "en",
  markets: [], trending: [], sol: null, sample: false,
  sort: "mcap", query: "",
  watchlist: new Set(JSON.parse(localStorage.getItem("radar-watchlist") || "[]")),
};

const I18N = {
  en: {
    tagline:"Understand any Solana token in plain language", refresh:"Refresh",
    sampleTitle:"Sample data mode.",
    sampleBody:"The public CoinGecko API is rate-limiting us right now, so you are seeing clearly-labeled sample numbers. Everything else works the same. Press Refresh in a minute for live data.",
    heroTitle:"Before you swap, take 10 seconds to look.",
    heroBody:"Thousands of long-tail tokens live on Solana. This radar turns CoinGecko market data and Solana on-chain data into one clear answer: what is moving, and does this token look healthy enough to even consider?",
    heroSafety:"Read-only by design: paste an address, never connect a wallet, never sign anything.",
    network:"Solana network", ecoMcap:"Solana ecosystem", ecoSub:"tracked tokens below",
    trendingTitle:"Trending right now", attrib:"Data by CoinGecko",
    trendingSub:"What the whole market is searching for. Attention is not quality — use the check below before acting on any of these.",
    moversTitle:"Solana ecosystem movers",
    moversSub:"Long-tail tokens in the Solana ecosystem, translated into plain language. Tap ☆ to build your watchlist digest.",
    searchPh:"Search name or symbol…", sortMcap:"Biggest", sortGainers:"Gainers", sortLosers:"Losers", sortVolume:"Most traded",
    colToken:"Token", colPrice:"Price", col24h:"24h", colMcap:"Market cap", colVolume:"24h volume", colVerdict:"Plain-language read",
    verdictNote:"The “read” is a simple heuristic from 24h move + trading activity. It is education, not financial advice.",
    checkTitle:"Pre-swap token check",
    checkSub:"Paste a Solana token mint address. We read its on-chain supply and holder concentration, and look it up on CoinGecko — before you buy anything.",
    checkBtn:"Check token", tryLabel:"Try:",
    walletTitle:"Wallet peek (read-only)",
    walletSub:"Paste any public Solana wallet address to see its SOL balance and token accounts, priced in USD and Rupiah. Nothing to connect, nothing to sign.",
    walletBtn:"Peek wallet",
    digestTitle:"Your watchlist digest",
    digestSub:"Star tokens above and get a plain-language summary of what moved — the weekly note, on demand. Saved only in this browser.",
    digestEmpty:"No starred tokens yet. Tap ☆ on any token above.",
    footerData:"Market data by", footerChain:"On-chain data via Solana public RPC",
    footerNote:"Read-only. No wallet connection, no transactions, not financial advice.",
    loading:"Loading…", live:"● LIVE", sample:"● SAMPLE DATA",
    hot:"Heating up", cool:"Cooling off", steady:"Steady", thin:"Thin trading — careful",
    updated:"Last updated", volume24:"24h volume", mcap:"market cap",
    checking:"Reading on-chain data…", peeking:"Reading wallet…",
    invalidAddr:"That does not look like a Solana address (base58, 32–44 characters).",
    notMint:"No token mint found at this address on Solana mainnet. Double-check the address — a wrong address is how people lose money.",
    listedCg:"Listed on CoinGecko", notListedCg:"Not found on CoinGecko by contract address. Unlisted long-tail tokens need extra caution: no public price history, harder to verify.",
    supply:"Total supply", decimals:"Decimals", topHolders:"Top 10 holder accounts hold",
    concentrationOk:"Holder concentration looks spread out for the top accounts we can see.",
    concentrationWarn:"A few accounts hold a large share. If they sell, price can drop fast — this is the classic long-tail risk.",
    concentrationBad:"Extreme concentration: a handful of accounts control most of the supply. Treat as very high risk.",
    price:"Price", change24:"24h change",
    verdictCaution:"Verdict: slow down. At least one warning above deserves a second look before any swap.",
    verdictOk:"Verdict: no obvious red flags from these checks. That is not a guarantee — always verify the official contract address from the project's own channels.",
    walletBalance:"SOL balance", walletValue:"Value", tokenAccounts:"Token accounts", nonempty:"with a balance",
    walletNote:"Balances are public on Solana; anyone can look. This app never asks for a seed phrase or private key — if a site does, close it.",
    digestUp:"is up", digestDown:"is down", digestFlat:"is roughly flat", today:"in the last 24h",
    digestBest:"Your strongest mover", digestWorst:"Your weakest mover",
    rpcDown:"Solana RPC unreachable from this browser right now; market data still works.",
    netOk:"Healthy", netUnknown:"Unknown",
  },
  id: {
    tagline:"Pahami token Solana apa pun dengan bahasa sederhana", refresh:"Muat ulang",
    sampleTitle:"Mode data contoh.",
    sampleBody:"API publik CoinGecko sedang membatasi permintaan, jadi angka yang tampil adalah data contoh berlabel jelas. Fitur lain tetap sama. Tekan Muat ulang semenit lagi untuk data langsung.",
    heroTitle:"Sebelum swap, luangkan 10 detik untuk melihat.",
    heroBody:"Ribuan token long-tail hidup di Solana. Radar ini mengubah data pasar CoinGecko dan data on-chain Solana menjadi satu jawaban jelas: apa yang sedang bergerak, dan apakah token ini cukup sehat untuk dipertimbangkan?",
    heroSafety:"Read-only by design: tempel alamat, tidak pernah connect wallet, tidak pernah tanda tangan apa pun.",
    network:"Jaringan Solana", ecoMcap:"Ekosistem Solana", ecoSub:"token terpantau di bawah",
    trendingTitle:"Sedang tren sekarang", attrib:"Data oleh CoinGecko",
    trendingSub:"Yang sedang dicari seluruh pasar. Perhatian bukan berarti kualitas — gunakan pemeriksaan di bawah sebelum bertindak.",
    moversTitle:"Pergerakan ekosistem Solana",
    moversSub:"Token long-tail di ekosistem Solana, diterjemahkan ke bahasa sederhana. Ketuk ☆ untuk membuat ringkasan watchlist kamu.",
    searchPh:"Cari nama atau simbol…", sortMcap:"Terbesar", sortGainers:"Naik", sortLosers:"Turun", sortVolume:"Terlaris",
    colToken:"Token", colPrice:"Harga", col24h:"24 jam", colMcap:"Kapitalisasi pasar", colVolume:"Volume 24 jam", colVerdict:"Bacaan sederhana",
    verdictNote:"“Bacaan” ini heuristik sederhana dari pergerakan 24 jam + aktivitas trading. Ini edukasi, bukan saran keuangan.",
    checkTitle:"Pemeriksaan token sebelum swap",
    checkSub:"Tempel alamat mint token Solana. Kami membaca supply on-chain dan konsentrasi holder, lalu mencarinya di CoinGecko — sebelum kamu membeli apa pun.",
    checkBtn:"Periksa token", tryLabel:"Coba:",
    walletTitle:"Intip wallet (read-only)",
    walletSub:"Tempel alamat wallet Solana publik apa pun untuk melihat saldo SOL dan akun tokennya, dihargai dalam USD dan Rupiah. Tidak ada yang perlu di-connect, tidak ada yang ditandatangani.",
    walletBtn:"Intip wallet",
    digestTitle:"Ringkasan watchlist kamu",
    digestSub:"Beri bintang pada token di atas dan dapatkan ringkasan bahasa sederhana tentang apa yang bergerak — catatan mingguan, kapan pun diminta. Tersimpan hanya di browser ini.",
    digestEmpty:"Belum ada token berbintang. Ketuk ☆ pada token di atas.",
    footerData:"Data pasar oleh", footerChain:"Data on-chain via RPC publik Solana",
    footerNote:"Read-only. Tanpa connect wallet, tanpa transaksi, bukan saran keuangan.",
    loading:"Memuat…", live:"● LANGSUNG", sample:"● DATA CONTOH",
    hot:"Sedang memanas", cool:"Sedang mendingin", steady:"Stabil", thin:"Trading tipis — hati-hati",
    updated:"Terakhir diperbarui", volume24:"volume 24 jam", mcap:"kapitalisasi pasar",
    checking:"Membaca data on-chain…", peeking:"Membaca wallet…",
    invalidAddr:"Itu tidak terlihat seperti alamat Solana (base58, 32–44 karakter).",
    notMint:"Tidak ditemukan mint token di alamat ini di mainnet Solana. Periksa lagi alamatnya — alamat yang salah adalah cara orang kehilangan uang.",
    listedCg:"Terdaftar di CoinGecko", notListedCg:"Tidak ditemukan di CoinGecko berdasarkan alamat kontrak. Token long-tail yang tidak terdaftar butuh kehati-hatian ekstra: tidak ada riwayat harga publik, lebih sulit diverifikasi.",
    supply:"Total supply", decimals:"Desimal", topHolders:"10 akun holder teratas memegang",
    concentrationOk:"Konsentrasi holder terlihat menyebar untuk akun teratas yang bisa kami lihat.",
    concentrationWarn:"Beberapa akun memegang porsi besar. Jika mereka menjual, harga bisa turun cepat — ini risiko klasik long-tail.",
    concentrationBad:"Konsentrasi ekstrem: segelintir akun menguasai sebagian besar supply. Anggap risiko sangat tinggi.",
    price:"Harga", change24:"Perubahan 24 jam",
    verdictCaution:"Kesimpulan: pelan-pelan. Setidaknya satu peringatan di atas layak dilihat lagi sebelum swap apa pun.",
    verdictOk:"Kesimpulan: tidak ada tanda bahaya jelas dari pemeriksaan ini. Itu bukan jaminan — selalu verifikasi alamat kontrak resmi dari kanal resmi proyeknya.",
    walletBalance:"Saldo SOL", walletValue:"Nilai", tokenAccounts:"Akun token", nonempty:"berisi saldo",
    walletNote:"Saldo bersifat publik di Solana; siapa pun bisa melihat. Aplikasi ini tidak pernah meminta seed phrase atau private key — jika ada situs yang meminta, tutup situs itu.",
    digestUp:"naik", digestDown:"turun", digestFlat:"kurang lebih datar", today:"dalam 24 jam terakhir",
    digestBest:"Pergerakan terkuatmu", digestWorst:"Pergerakan terlemahmu",
    rpcDown:"RPC Solana tidak terjangkau dari browser ini saat ini; data pasar tetap bekerja.",
    netOk:"Sehat", netUnknown:"Tidak diketahui",
  },
};
const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;

/* ---------- formatting helpers ---------- */
const fmtUsd = (n) => n == null || isNaN(n) ? "—" :
  Math.abs(n) >= 1 ? "$" + n.toLocaleString("en-US",{maximumFractionDigits:2}) :
  "$" + n.toPrecision(3);
const fmtBig = (n) => n == null || isNaN(n) ? "—" :
  "$" + Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:2}).format(n);
const fmtIdr = (n) => n == null || isNaN(n) ? "—" :
  "Rp" + Math.round(n).toLocaleString("id-ID");
const fmtPct = (n) => n == null || isNaN(n) ? "—" : (n >= 0 ? "+" : "") + n.toFixed(2) + "%";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isSolanaAddress = (s) => /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test((s || "").trim());

/* ---------- data layer ---------- */
async function cgFetch(path) {
  const headers = {};
  if (window.CG_DEMO_KEY) headers["x-cg-demo-api-key"] = window.CG_DEMO_KEY;
  const res = await fetch(CG_BASE + path, { headers });
  if (!res.ok) throw new Error("CoinGecko HTTP " + res.status);
  return res.json();
}
async function rpc(method, params) {
  const res = await fetch(SOLANA_RPC, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params: params || [] }),
  });
  if (!res.ok) throw new Error("RPC HTTP " + res.status);
  const json = await res.json();
  if (json.error) throw new Error(json.error.message || "RPC error");
  return json.result;
}

/* Clearly-labeled sample data, used only if the public API rate-limits us. */
const SAMPLE = {
  sol: { usd: 57.41, idr: 1056750, usd_24h_change: -0.90 },
  trending: [
    { id:"sample-pengu", name:"Pudgy Penguins (sample)", symbol:"PENGU", rank:139, price:0.0032, change:1.2, thumb:"" },
    { id:"sample-bonk", name:"Bonk (sample)", symbol:"BONK", rank:60, price:0.000012, change:4.5, thumb:"" },
    { id:"sample-jup", name:"Jupiter (sample)", symbol:"JUP", rank:85, price:0.21, change:-2.1, thumb:"" },
  ],
  markets: [
    { id:"usd-coin", name:"USDC (sample)", symbol:"usdc", image:"", current_price:1.0, market_cap:7e10, total_volume:5e9, price_change_percentage_24h:0.01 },
    { id:"bonk", name:"Bonk (sample)", symbol:"bonk", image:"", current_price:0.000012, market_cap:9e8, total_volume:4e7, price_change_percentage_24h:4.5 },
    { id:"jupiter-exchange-solana", name:"Jupiter (sample)", symbol:"jup", image:"", current_price:0.21, market_cap:6e8, total_volume:2e7, price_change_percentage_24h:-2.1 },
    { id:"raydium", name:"Raydium (sample)", symbol:"ray", image:"", current_price:1.1, market_cap:3e8, total_volume:1.5e7, price_change_percentage_24h:7.8 },
  ],
};

/* ---------- verdict heuristic (education, not advice) ---------- */
function verdictFor(c) {
  const ch = c.price_change_percentage_24h ?? 0;
  const turnover = c.market_cap > 0 ? (c.total_volume || 0) / c.market_cap : 0;
  if (turnover < 0.005 && c.market_cap > 0) return { key:"thin", cls:"pill-warn" };
  if (ch >= 5) return { key:"hot", cls:"pill-hot" };
  if (ch <= -5) return { key:"cool", cls:"pill-cool" };
  return { key:"steady", cls:"pill-steady" };
}

/* ---------- rendering ---------- */
function renderHero() {
  if (state.sol) {
    document.getElementById("solPriceUsd").textContent = fmtUsd(state.sol.usd);
    document.getElementById("solPriceIdr").textContent = fmtIdr(state.sol.idr);
    const el = document.getElementById("solChange");
    el.textContent = fmtPct(state.sol.usd_24h_change) + " / 24h";
    el.className = "stat-sub " + ((state.sol.usd_24h_change ?? 0) >= 0 ? "pos" : "neg");
  }
  const mcap = state.markets.reduce((a, c) => a + (c.market_cap || 0), 0);
  const vol = state.markets.reduce((a, c) => a + (c.total_volume || 0), 0);
  document.getElementById("ecoMcap").textContent = fmtBig(mcap);
  document.getElementById("ecoVolume").textContent = fmtBig(vol) + " " + t("volume24");
  const badge = document.getElementById("dataBadge");
  badge.textContent = state.sample ? t("sample") : t("live");
  badge.className = "badge " + (state.sample ? "badge-sample" : "badge-live");
  document.getElementById("fallbackBanner").hidden = !state.sample;
  document.getElementById("updatedAt").textContent =
    t("updated") + ": " + new Date().toLocaleString(state.lang === "id" ? "id-ID" : "en-US");
}

function renderTrending() {
  const grid = document.getElementById("trendingGrid");
  grid.innerHTML = state.trending.map((c, i) => `
    <div class="trend">
      ${c.thumb ? `<img src="${esc(c.thumb)}" alt="">` : ""}
      <div><span class="rank">#${i + 1} · rank ${c.rank ?? "—"}</span>
      <strong>${esc(c.name)}</strong>
      <span>${esc(String(c.symbol).toUpperCase())} · ${fmtUsd(c.price)} ·
      <span class="${(c.change ?? 0) >= 0 ? "pos" : "neg"}">${fmtPct(c.change)}</span></span></div>
    </div>`).join("") || `<p class="muted">—</p>`;
}

function renderMovers() {
  let rows = [...state.markets];
  const q = state.query.trim().toLowerCase();
  if (q) rows = rows.filter((c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q));
  const by = {
    mcap: (a, b) => (b.market_cap || 0) - (a.market_cap || 0),
    gainers: (a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0),
    losers: (a, b) => (a.price_change_percentage_24h || 0) - (b.price_change_percentage_24h || 0),
    volume: (a, b) => (b.total_volume || 0) - (a.total_volume || 0),
  };
  rows.sort(by[state.sort] || by.mcap);
  document.getElementById("moversBody").innerHTML = rows.slice(0, 50).map((c) => {
    const v = verdictFor(c);
    const on = state.watchlist.has(c.id);
    return `<tr>
      <td><button class="star ${on ? "on" : ""}" data-star="${esc(c.id)}" aria-label="star" type="button">${on ? "★" : "☆"}</button></td>
      <td><div class="token-cell">${c.image ? `<img src="${esc(c.image)}" alt="">` : ""}
        <div><strong>${esc(c.name)}</strong><br><small>${esc(c.symbol)}</small></div></div></td>
      <td>${fmtUsd(c.current_price)}</td>
      <td class="${(c.price_change_percentage_24h ?? 0) >= 0 ? "pos" : "neg"}">${fmtPct(c.price_change_percentage_24h)}</td>
      <td>${fmtBig(c.market_cap)}</td><td>${fmtBig(c.total_volume)}</td>
      <td><span class="pill ${v.cls}">${t(v.key)}</span></td></tr>`;
  }).join("") || `<tr><td colspan="7" class="muted">—</td></tr>`;
  document.querySelectorAll("[data-star]").forEach((b) =>
    b.addEventListener("click", () => toggleStar(b.dataset.star)));
}

function renderDigest() {
  const el = document.getElementById("digestResult");
  const starred = state.markets.filter((c) => state.watchlist.has(c.id));
  if (!starred.length) { el.innerHTML = `<p class="muted">${t("digestEmpty")}</p>`; return; }
  const lines = starred.map((c) => {
    const ch = c.price_change_percentage_24h ?? 0;
    const dir = ch > 0.5 ? t("digestUp") : ch < -0.5 ? t("digestDown") : t("digestFlat");
    return `<li><span class="icon ${ch >= 0 ? "icon-ok" : "icon-bad"}">${ch >= 0 ? "▲" : "▼"}</span>
      <strong>${esc(c.name)}</strong> ${dir} <strong>${fmtPct(ch)}</strong> ${t("today")} · ${fmtUsd(c.current_price)}</li>`;
  }).join("");
  const sorted = [...starred].sort((a, b) =>
    (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0));
  el.innerHTML = `<ul class="check-list">${lines}</ul>
    <p>${t("digestBest")}: <strong>${esc(sorted[0].name)}</strong> (${fmtPct(sorted[0].price_change_percentage_24h)}).
    ${t("digestWorst")}: <strong>${esc(sorted[sorted.length - 1].name)}</strong>
    (${fmtPct(sorted[sorted.length - 1].price_change_percentage_24h)}).</p>`;
}

function toggleStar(id) {
  state.watchlist.has(id) ? state.watchlist.delete(id) : state.watchlist.add(id);
  localStorage.setItem("radar-watchlist", JSON.stringify([...state.watchlist]));
  renderMovers(); renderDigest();
}

/* ---------- loaders ---------- */
async function loadMarket() {
  try {
    const [solRes, trendRes, marketsRes] = await Promise.all([
      cgFetch("/simple/price?ids=solana&vs_currencies=usd,idr&include_24hr_change=true"),
      cgFetch("/search/trending"),
      cgFetch("/coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=50&page=1&price_change_percentage=24h"),
    ]);
    state.sol = solRes.solana;
    state.trending = (trendRes.coins || []).slice(0, 10).map(({ item }) => ({
      id: item.id, name: item.name, symbol: item.symbol, rank: item.market_cap_rank,
      thumb: item.thumb, price: item.data?.price,
      change: item.data?.price_change_percentage_24h?.usd,
    }));
    state.markets = marketsRes;
    state.sample = false;
  } catch (e) {
    console.warn("CoinGecko public API unavailable, using labeled sample data:", e);
    state.sol = SAMPLE.sol; state.trending = SAMPLE.trending;
    state.markets = SAMPLE.markets; state.sample = true;
  }
  renderHero(); renderTrending(); renderMovers(); renderDigest();
}

async function loadNetwork() {
  const statusEl = document.getElementById("netStatus");
  try {
    const [health, slot, epoch] = await Promise.all([
      rpc("getHealth"), rpc("getSlot"), rpc("getEpochInfo"),
    ]);
    statusEl.textContent = health === "ok" ? t("netOk") : String(health);
    statusEl.className = "stat-value " + (health === "ok" ? "pos" : "neg");
    document.getElementById("netSlot").textContent = "slot " + Number(slot).toLocaleString("en-US");
    document.getElementById("netEpoch").textContent =
      "epoch " + epoch.epoch + " · " + Math.round(100 * epoch.slotIndex / epoch.slotsInEpoch) + "%";
  } catch (e) {
    console.warn("Solana RPC unreachable:", e);
    statusEl.textContent = t("netUnknown");
    document.getElementById("netSlot").textContent = t("rpcDown");
    document.getElementById("netEpoch").textContent = "";
  }
}

/* ---------- pre-swap token check (Solana RPC + CoinGecko contract lookup) ---------- */
async function checkToken(mint) {
  const el = document.getElementById("checkResult");
  if (!isSolanaAddress(mint)) { el.innerHTML = `<p class="error">${t("invalidAddr")}</p>`; return; }
  el.innerHTML = `<p class="loading">${t("checking")}</p>`;
  try {
    const [supplyRes, largestRes, cgRes] = await Promise.allSettled([
      rpc("getTokenSupply", [mint]),
      rpc("getTokenLargestAccounts", [mint]),
      cgFetch("/coins/solana/contract/" + encodeURIComponent(mint)),
    ]);
    if (supplyRes.status !== "fulfilled" || !supplyRes.value?.value) {
      el.innerHTML = `<p class="error">${t("notMint")}</p>`; return;
    }
    const supply = supplyRes.value.value;
    const totalUi = supply.uiAmount || 0;
    let top10Pct = null;
    if (largestRes.status === "fulfilled" && totalUi > 0) {
      const sum = (largestRes.value.value || []).reduce((a, x) => a + (x.uiAmount || 0), 0);
      top10Pct = 100 * sum / totalUi;
    }
    const cg = cgRes.status === "fulfilled" ? cgRes.value : null;
    const checks = [];
    let warnings = 0;
    if (cg) {
      const md = cg.market_data || {};
      checks.push({ icon:"✓", cls:"icon-ok",
        html:`<strong>${t("listedCg")}:</strong> ${esc(cg.name)} (${esc(String(cg.symbol).toUpperCase())}) · ` +
             `${t("price")} ${fmtUsd(md.current_price?.usd)} · ${t("change24")} ${fmtPct(md.price_change_percentage_24h)} · ` +
             `${t("mcap")} ${fmtBig(md.market_cap?.usd)}` });
    } else {
      warnings++;
      checks.push({ icon:"!", cls:"icon-warn", html:t("notListedCg") });
    }
    if (top10Pct != null) {
      if (top10Pct >= 80) { warnings++; checks.push({ icon:"✕", cls:"icon-bad",
        html:`<strong>${t("topHolders")} ${top10Pct.toFixed(1)}%.</strong> ${t("concentrationBad")}` }); }
      else if (top10Pct >= 50) { warnings++; checks.push({ icon:"!", cls:"icon-warn",
        html:`<strong>${t("topHolders")} ${top10Pct.toFixed(1)}%.</strong> ${t("concentrationWarn")}` }); }
      else checks.push({ icon:"✓", cls:"icon-ok",
        html:`<strong>${t("topHolders")} ${top10Pct.toFixed(1)}%.</strong> ${t("concentrationOk")}` });
    }
    el.innerHTML = `
      <dl class="kv">
        <dt>Mint</dt><dd>${esc(mint)}</dd>
        <dt>${t("supply")}</dt><dd>${totalUi.toLocaleString("en-US",{maximumFractionDigits:2})}</dd>
        <dt>${t("decimals")}</dt><dd>${supply.decimals}</dd>
      </dl>
      <ul class="check-list">${checks.map((c) =>
        `<li><span class="icon ${c.cls}">${c.icon}</span>${c.html}</li>`).join("")}</ul>
      <p class="verdict">${warnings ? t("verdictCaution") : t("verdictOk")}</p>`;
  } catch (e) {
    el.innerHTML = `<p class="error">${esc(e.message)}</p>`;
  }
}

/* ---------- wallet peek (read-only) ---------- */
async function peekWallet(addr) {
  const el = document.getElementById("walletResult");
  if (!isSolanaAddress(addr)) { el.innerHTML = `<p class="error">${t("invalidAddr")}</p>`; return; }
  el.innerHTML = `<p class="loading">${t("peeking")}</p>`;
  try {
    const [balRes, tokensRes] = await Promise.all([
      rpc("getBalance", [addr]),
      rpc("getTokenAccountsByOwner", [addr, { programId: SPL_TOKEN_PROGRAM }, { encoding: "jsonParsed" }]),
    ]);
    const sol = (balRes.value || 0) / 1e9;
    const accounts = tokensRes.value || [];
    const nonempty = accounts.filter((a) =>
      (a.account?.data?.parsed?.info?.tokenAmount?.uiAmount || 0) > 0).length;
    const usd = state.sol ? sol * state.sol.usd : null;
    const idr = state.sol ? sol * state.sol.idr : null;
    el.innerHTML = `
      <dl class="kv">
        <dt>${t("walletBalance")}</dt><dd>${sol.toLocaleString("en-US",{maximumFractionDigits:6})} SOL</dd>
        <dt>${t("walletValue")}</dt><dd>${fmtUsd(usd)} · ${fmtIdr(idr)}</dd>
        <dt>${t("tokenAccounts")}</dt><dd>${accounts.length} (${nonempty} ${t("nonempty")})</dd>
      </dl>
      <p class="muted">${t("walletNote")}</p>`;
  } catch (e) {
    el.innerHTML = `<p class="error">${esc(e.message)}</p>`;
  }
}

/* ---------- i18n + wiring ---------- */
function applyLang() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.getElementById("langToggle").textContent =
    state.lang === "en" ? "Bahasa Indonesia" : "English";
  renderHero(); renderTrending(); renderMovers(); renderDigest();
}
document.getElementById("langToggle").addEventListener("click", () => {
  state.lang = state.lang === "en" ? "id" : "en";
  localStorage.setItem("radar-lang", state.lang);
  applyLang(); loadNetwork();
});
document.getElementById("refreshBtn").addEventListener("click", () => { loadMarket(); loadNetwork(); });
document.getElementById("searchInput").addEventListener("input", (e) => {
  state.query = e.target.value; renderMovers();
});
document.querySelectorAll(".seg-btn").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".seg-btn").forEach((x) => x.classList.remove("active"));
  b.classList.add("active"); state.sort = b.dataset.sort; renderMovers();
}));
document.getElementById("checkForm").addEventListener("submit", (e) => {
  e.preventDefault(); checkToken(document.getElementById("mintInput").value.trim());
});
document.querySelectorAll("[data-mint]").forEach((b) => b.addEventListener("click", () => {
  document.getElementById("mintInput").value = b.dataset.mint; checkToken(b.dataset.mint);
}));
document.getElementById("walletForm").addEventListener("submit", (e) => {
  e.preventDefault(); peekWallet(document.getElementById("walletInput").value.trim());
});

applyLang();
loadMarket();
loadNetwork();
