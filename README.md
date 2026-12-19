# Silk Road Guide

O'zbekiston bo'ylab sayohat qo'llanmasi. Uch tilda (uz / ru / en) ishlaydi.

**Texnologiyalar:** Next.js (App Router), TypeScript, Tailwind CSS 4, next-intl, Leaflet (OpenStreetMap).

## Ishga tushirish

```bash
npm install
npm run dev
```

`http://localhost:3000` o'zi `/uz` ga o'tadi.

## Sahifalar

| Manzil | Tavsif |
|---|---|
| `/[til]` | Bosh sahifa |
| `/[til]/cities` | Shaharlar va xarita |
| `/[til]/cities/[slug]` | Shahar sahifasi (xarita, yo'nalishlar) |
| `/[til]/routes` | Kunma-kun tayyor yo'nalishlar |
| `/[til]/favorites` | Saralanganlar (brauzerda, `localStorage`) |

## Qayerda nima

- `src/data/cities.ts`: shaharlar. Rasm qo'shish uchun `image: "/cities/samarkand.jpg"` yozing va faylni `public/cities/` ga tashlang. Rasm bo'lmasa, naqshli tasvir chiqadi.
- `src/data/routes.ts`: yo'nalishlar va kunlik rejalar.
- `src/messages/*.json`: tarjimalar.
- `src/app/globals.css`: ranglar va shriftlar (`@theme`).
- `src/components/`: Navbar, Footer, CityCard, CityArt, xarita, saralanganlar.

## Keyingi qadam

Login (Auth.js) oxirida qo'shiladi; shunda saralanganlar `localStorage` dan bazaga o'tkaziladi.
