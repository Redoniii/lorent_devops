# lorent_devops

Web aplikacion i thjeshte (Node.js + Express) me dy routes:

| Route     | Pershkrimi                                                    |
|-----------|---------------------------------------------------------------|
| `/`       | Home: shfaq posterin UIBM me lendet e cloud-it                 |
| `/health` | Health: kthen statusin e aplikacionit ne JSON                  |

Shembull pergjigje nga `/health`:

```json
{ "status": "ok", "uptime": 42, "timestamp": "2026-12-04T18:45:00.000Z", "version": "1.0.0" }
```

## Ekzekutimi lokal

Kerkohet [Node.js](https://nodejs.org) 18 ose me i ri.

```bash
npm install
npm start
```

Hap http://localhost:3000 dhe http://localhost:3000/health

Porti mund te ndryshohet me variablen `PORT` (p.sh. `PORT=8080 npm start`).

## Struktura

```
index.js          # serveri Express me routes / dhe /health
public/index.html # faqja home
api/index.js      # pika hyrese per Vercel
vercel.json       # konfigurimi per Vercel
netlify.toml      # konfigurimi per Netlify
netlify/functions/health.mjs  # /health si Netlify Function
```

## Deploy

- **IaaS (VM lokale):** instalo Node.js ne VM, klono repo-n, `npm install`, `npm start`.
- **PaaS (Netlify):** ne netlify.com: "Add new project" → "Import an existing project" → GitHub → zgjidh kete repo → "Deploy". `netlify.toml` i jep te gjitha cilesimet (publish: `public`, functions: `netlify/functions`). Home sherbehet si faqe statike, `/health` si Netlify Function.
- **PaaS (Vercel, alternative):** importo repo-n ne Vercel; `vercel.json` e konfiguron automatikisht.
