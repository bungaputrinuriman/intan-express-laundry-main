# PROJECT BRIEF — UI/Design Redesign
## Intan Express Laundry — Jasa Laundry Kilat & Higienis

---

## Tujuan & Scope

Mengubah tampilan storefront **Intan Express Laundry** dari template default "Editorial Mono" menjadi tampilan **energetic clean express** — biru air/teal segar dengan aksen oranye/kuning energi (melambangkan layanan kilat/express), bersih, modern, dan mudah dipahami. Fokus murni pada UI/styling; tidak ada perubahan fitur.

---

## Urutan Pengerjaan

1. Update `config/site.config.ts` — warna teal-oranye, tagline express, data nyata
2. Redesign `app/globals.css` — teal & orange palette, font Outfit + Inter, rounded corners
3. Update `app/layout.tsx` — font loader
4. Isi `data/products.ts` — katalog paket laundry (cuci setrika, setrika saja, sprei, karpet, helm, boneka, sepatu)
5. Verifikasi dan test semua halaman

---

## Ringkasan Singkat

Intan Express Laundry menawarkan jasa pencucian cepat (express) harian dan khusus (sepatu, sprei, helm, boneka, karpet). Dengan tema **energetic clean express** (perpaduan warna biru/teal dan aksen oranye cerah), situs ini akan menonjolkan aspek kecepatan (express), kerapian, dan kualitas higienis kepada pelanggan di wilayah Garum, Blitar.

---

## Yang TIDAK Boleh Diubah

- Alur order via WA/transfer
- Struktur komponen dan logic
- Sistem admin

---

## Yang HARUS Diubah

### 1. Warna & Palet
| Token | Saat Ini | Target |
|-------|----------|--------|
| `primaryColor` | `#0F766E` emerald | `#0369A1` biru laut cerah |
| `accentColor` | `#D4A24E` gold | `#F97316` oranye express cerah |
| `--color-surface` | `#faf9f6` | `#F0FDFA` teal sangat muda |
| `--color-surface-muted` | `#efede6` | `#CCFBF1` teal muda |
| `--color-foreground` | `#1c1b19` | `#042F2E` teal tua gelap |
| `--color-foreground-muted` | `#6e6b63` | `#0D9488` teal medium |
| `--color-border` | `#e1ded5` | `#99F6E4` border teal |

### 2. Typography
- **Display**: **Outfit** (modern, sporty, clean)
- **Body**: **Inter** (highly readable)
- Heading: Outfit Bold
- Body: Inter Regular/Medium

### 3. Border Radius
- Modern sharp: `--radius-sm: 4px`, `--radius-md: 8px`, `--radius-lg: 12px`

### 4. Konten site.config.ts
```ts
businessName: 'Intan Express Laundry'
tagline: 'Laundry kilat kualitas hebat — bersih, rapi, higienis, tepat waktu.'
primaryColor: '#0369A1'
accentColor: '#F97316'
coverImage: [foto interior laundry modern atau setrika uap]
whatsappNumber: '085735002220'
bankAccount: { bank: '[bank asli]', accountNumber: '[rekening asli]', accountName: 'Intan Express Laundry' }
address: 'Jl. Garum (Timur Pasar Garum), Blitar, Jawa Timur'
```

---

## Design Reference

**Style target:** Energetic, professional & fast-service laundry
- Kombinasi warna biru air/teal segar dan oranye cerah
- Sudut border radius tajam-sedang (4px-12px) untuk kesan profesional dan presisi
- Font Outfit untuk heading memberikan kesan modern dan dinamis
- Tampilan grid produk yang tertata rapi

---

## Checklist Pekerjaan

### Priority 1 — WAJIB
- [ ] Isi semua data nyata di `config/site.config.ts` (gunakan alamat Jl. Garum Blitar dan WA 085735002220)
- [ ] Ganti warna ke biru-teal dan oranye
- [ ] Update `app/globals.css` — express teal palette + Outfit/Inter
- [ ] Update `app/layout.tsx` — font loader Outfit & Inter
- [ ] Atur border radius (4-12px)
- [ ] Isi `data/products.ts` dengan paket laundry nyata berikut:
  - Cuci Setrika: Rp 6.000 / kg
  - Setrika Saja: Rp 4.000 / kg
  - Cuci Kering: Rp 4.000 / kg
  - Cuci Karpet: Rp 10.000 / m
  - Cuci Helm: Rp 15.000 / pcs
  - Cuci Boneka: Rp 10.000 - Rp 25.000 / pcs
  - Cuci Sepatu: Rp 20.000 - Rp 35.000 / pasang
  - Cuci Sprei / Bed Cover: Rp 10.000 - Rp 25.000 / pcs
- [ ] Ganti cover image ke foto bertema laundry bersih/express
- [ ] Ganti `bankAccount.accountName` dari "Faraway Label"

### Priority 2 — PENTING
- [ ] Tagline yang menekankan pelayanan kilat dan kebersihan higienis
- [ ] Verifikasi tombol order WhatsApp

### Priority 3 — ENHANCEMENT (Opsional)
- [ ] Badge status "Express Kilat Tersedia"
- [ ] Info diskon kuantitas (laundry > 10 kg gratis 1 kg)

### Testing
- [ ] Test mobile responsiveness
- [ ] Test flow checkout hingga WhatsApp

---

## Q&A

**Q: Bagaimana dengan harga produk berentang seperti Cuci Boneka (Rp 10.000 - Rp 25.000)?**
A: Di `data/products.ts`, buat produk dengan harga dasar terkecil (misal Rp 10.000) dan beri deskripsi penjelas: "Mulai dari Rp10.000 hingga Rp25.000 tergantung ukuran boneka".

---

## File Utama yang Akan Diubah

| File | Perubahan |
|------|-----------|
| `config/site.config.ts` | Warna, data bisnis, alamat nyata, WA nyata |
| `app/globals.css` | Teal & orange palette, Outfit & Inter |
| `app/layout.tsx` | Font loader |
| `data/products.ts` | Daftar produk, deskripsi, dan harga nyata |

---

## Catatan Penting

- Data nomor WA asli: `085735002220` dan Alamat: `Jl. Garum (Timur Pasar Garum), Blitar` **wajib diimplementasikan**.
