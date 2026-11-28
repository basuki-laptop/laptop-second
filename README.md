# 💻 Laptop Second

A project by axcora technology https://www.axcora.com

Themes Stack https://www.hockeycomputindo.com

[Eleventy](https://img.shields.io/badge/Eleventy-11ty-black?style=flat-square)
[Decap CMS](https://img.shields.io/badge/CMS-Decap-FF0080?style=flat-square)
[Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square)
[License](https://img.shields.io/badge/License-Premium-red?style=flat-square)

> **Curated flagship second-hand laptops — ThinkPad, MacBook, Dell XPS.**
> 42-point QC · Verified battery & SSD · Written warranty · Shipping across Indonesia.

🔗 **Live:** [https://laptop-second.com](https://laptop-second.com)

---

## ✨ Features

| Feature | Detail |
| --- | --- |
| 🛒 Product Catalog | From `content/produk/*.md` — 1 file = 1 product |
| 📝 CMS Editable | Home, Catalog, Services, About, Contact via `/admin/` |
| 🔍 SEO | Per-page title/description + Open Graph + Twitter Card |
| 🖼️ Branding | Logo & favicon from `metadata` |
| 📰 Feed | `/feed/feed.xml` |
| ⚡ Stack | Eleventy (11ty) + Decap CMS + Netlify + Git Gateway |

---

## 🚀 Quick Start

```bash
npm install
npm start
```

| URL | Description |
| --- | --- |
| `http://localhost:8080` | Website |
| `http://localhost:8080/admin/` | Decap CMS Admin |

### 📦 Build

```bash
npm run build
```

---

## 🗂️ Structure

```text
content/
├── index.md            # Home
├── produk.md           # Catalog page
├── services.md         # Services page
├── kontak.md           # Contact page
├── produk/*.md         # 1 file = 1 product
└── pages/about.md      # About page (collection: pages)

public/
├── img/                # Logo, favicon, product photos
└── admin/              # Decap CMS (config.yml + index.html)

_data/
└── metadata.json       # Navbar, footer, WA, kurasi, transparansi
```

---

## 🛠️ CMS / Admin

- **Admin:** `/admin/`
- **Auth:** Netlify Identity + Git Gateway
- **Config:** `public/admin/config.yml`
- **Local test:**

  ```bash
  # terminal 1
  npm start

  # terminal 2
  npx decap-server
  ```

  > Set `local_backend: true` in `config.yml` for local testing.

---

## 📄 License

> **Premium Project — Cloning allowed, RESALE PROHIBITED.**
>
> See [`LICENSE`](./LICENSE) for full details.

---

## 📞 Contact

| Channel | Info |
| --- | --- |
| 🌐 Website | [laptop-second.com/kontak](https://laptop-second.com/kontak/) |
| 💬 WhatsApp | [+62 819-5702-8868](https://wa.me/6281957028868) |
| 📍 Showroom | Jl. Raya Darmo Permai Selatan No. 48, Surabaya 60226 |
| 🕙 Hours | Monday – Saturday, 10.00 – 19.00 WIB |

---

## 🇮🇩 Versi Indonesia

**Laptop Second** — Toko laptop second flagship terkurasi.
QC 42 titik, baterai & SSD terverifikasi, garansi tertulis, kirim se-Indonesia.

```bash
npm install
npm start
```

**Lisensi:** Premium Project. **Boleh di-clone, DILARANG dijual.**
Lihat file [`LICENSE`](./LICENSE).

---

A project by axcora technology https://www.axcora.com

Themes Stack https://www.hockeycomputindo.com
