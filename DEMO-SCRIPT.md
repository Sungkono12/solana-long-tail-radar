# Demo script — Solana Long-Tail Radar (≤ 3 minutes)

Narasi Bahasa Indonesia (boleh dibaca apa adanya), teks layar Bahasa Inggris.
Rekam layar (screen recording) sambil menjalankan app lokal atau live demo.
Target total: ±2 menit 40 detik. Bicara santai, jangan terburu-buru.

**Persiapan sebelum rekam:**
- Jalankan app (`python3 -m http.server 8000` → http://localhost:8000), pastikan badge **● LIVE** (bukan SAMPLE). Kalau SAMPLE, tunggu semenit lalu Refresh — jangan rekam mode contoh untuk demo utama.
- Siapkan alamat wallet Solana publik apa pun untuk contoh "wallet peek" (alamat publik siapa saja boleh; jangan pakai seed phrase — app tidak pernah memintanya).
- Browser fullscreen, zoom 100–110%, tutup tab lain.

---

### 0:00–0:25 — Masalahnya
**Layar:** halaman utama, hero terlihat. Teks layar: *"Thousands of long-tail tokens. One question: is this safe to even consider?"*
**Narasi:** "Di Solana ada ribuan token long-tail. Untuk pemula, masalahnya bukan kurang data — datanya kebanyakan, dan bahasanya teknis. Solana Long-Tail Radar mengubah data CoinGecko dan data on-chain Solana menjadi satu jawaban sederhana, sebelum kamu swap."

### 0:25–0:55 — Satu layar: harga, jaringan, tren
**Layar:** tunjuk kartu SOL (USD + Rupiah), status jaringan Solana, lalu scroll ke Trending. Teks layar: *"SOL in USD + Rupiah · live Solana network · trending now — Data by CoinGecko"*
**Narasi:** "Di atas langsung terlihat harga SOL dalam dolar dan Rupiah, status jaringan Solana secara langsung — slot dan epoch-nya — lalu koin yang sedang tren menurut CoinGecko. Tapi kami jujur di layar: perhatian bukan berarti kualitas."

### 0:55–1:30 — Pergerakan ekosistem + bacaan sederhana
**Layar:** tabel Solana ecosystem movers. Klik tab **Gainers**, lalu **Most traded**, ketik pencarian singkat, beri bintang (☆) pada 2–3 token. Teks layar: *"Plain-language reads: Heating up · Cooling off · Thin trading — careful"*
**Narasi:** "Ini token-token ekosistem Solana dari CoinGecko. Bisa diurutkan: terbesar, naik, turun, terlaris. Setiap token dapat bacaan bahasa sederhana — sedang memanas, mendingin, stabil, atau trading-nya tipis, hati-hati. Saya beri bintang beberapa token untuk ringkasan nanti."

### 1:30–2:10 — Pemeriksaan sebelum swap (inti demo)
**Layar:** scroll ke Pre-swap token check, klik chip **BONK** (atau USDC). Tunggu hasil: supply, konsentrasi top-10 holder, status terdaftar di CoinGecko, kesimpulan. Teks layar: *"Pre-swap check: on-chain supply + holder concentration + CoinGecko cross-check"*
**Narasi:** "Ini bagian terpentingnya. Tempel alamat mint token apa pun — kami baca supply dan konsentrasi holder terbesar langsung dari blockchain Solana, lalu cek silang ke CoinGecko: token ini terdaftar atau tidak, harganya berapa. Hasilnya checklist sederhana dan satu kesimpulan. Kalau holder-nya terkonsentrasi di segelintir akun, app memperingatkan: pelan-pelan."

### 2:10–2:35 — Intip wallet + ringkasan watchlist
**Layar:** tempel alamat wallet publik, klik **Peek wallet** (saldo SOL + nilai USD/Rupiah). Lalu scroll ke watchlist digest. Teks layar: *"Read-only wallet peek · your watchlist digest"*
**Narasi:** "Wallet pun bisa diintip read-only: saldo SOL dan nilainya dalam Rupiah, tanpa connect wallet. Dan token berbintang tadi menjadi ringkasan sederhana: mana yang naik, mana yang turun."

### 2:35–2:55 — Penutup: keamanan + bahasa
**Layar:** klik tombol **Bahasa Indonesia** (seluruh UI berubah), kembali ke atas. Teks layar: *"Read-only by design. No wallet connection. No signing. EN / Bahasa Indonesia."*
**Narasi:** "Seluruh app dwibahasa Inggris dan Indonesia, dan read-only by design: tidak pernah connect wallet, tidak pernah tanda tangan, tidak pernah meminta seed phrase. Data pasar dari CoinGecko, verifikasi dari Solana. Terima kasih."

---

**Checklist unggah:** video ≤3 menit, publik/anyone-with-link (YouTube unlisted, Loom, atau X), tempel URL-nya ke SUBMISSION.md menggantikan `{{DEMO_VIDEO_URL}}`.
