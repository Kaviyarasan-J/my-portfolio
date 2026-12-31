# Kaviyarasan J — Portfolio (`kaviyarasanj.com`)

A minimal, editorial portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **next-themes** (light & dark mode).

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customizing Your Content

All personal details, projects, experience, writing, and social links live in a single file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

To add a downloadable resume, place your PDF at `public/resume.pdf` and set:

```ts
resumeUrl: "/resume.pdf",
```

## Production Build

```bash
npm run build
npm run start
```

---

## Deploying to Vercel & Connecting `kaviyarasanj.com`

1. **Push this repo to GitHub** (create a new repository and push the project).
2. **Import into Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new) and select your GitHub repository.
   - Framework preset is auto-detected as **Next.js** — click **Deploy**.
3. **Move DNS to Cloudflare (Free)** *(recommended so you can also use Cloudflare Email Routing)*:
   - Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com) and add `kaviyarasanj.com`.
   - Copy the two Cloudflare nameservers shown and paste them into your registrar (GoDaddy / Namecheap / etc.) under custom nameservers.
4. **Connect `kaviyarasanj.com` in Vercel**:
   - In your Vercel project → **Settings → Domains**, add `kaviyarasanj.com` (and `www.kaviyarasanj.com` redirecting to apex).
   - Add the DNS records Vercel displays inside **Cloudflare → DNS → Records** with **Proxy status: DNS only (grey cloud)** — this prevents SSL handshake errors and redirect loops with Vercel.
     - `A` record: `@` → Vercel IP shown in dashboard (commonly `76.76.21.21`) — **DNS only**
     - `CNAME` record: `www` → `cname.vercel-dns.com` — **DNS only**

---

## Setting Up Domain Email (`hello@kaviyarasanj.com`) for Free

### 1. Receive Emails (Cloudflare Email Routing → Gmail)
1. In Cloudflare, select `kaviyarasanj.com` → **Email → Email Routing**.
2. Click **Enable Email Routing** and let Cloudflare automatically add the required **MX** and **TXT (SPF)** records.
3. Add your personal Gmail as a **Destination address** and verify it via the email Cloudflare sends you.
4. Create a **Routing rule**:
   - Custom address: `hello@kaviyarasanj.com` (or enable Catch-all)
   - Action: **Send to an email** → your personal Gmail address.

### 2. Send & Reply as `hello@kaviyarasanj.com` from Gmail (Resend Free SMTP)
1. Sign up free at [resend.com](https://resend.com) and add `kaviyarasanj.com` under **Domains**.
2. Add the DNS records Resend gives you in **Cloudflare → DNS** (DKIM `resend._domainkey`, SPF/MX for sending subdomain, and `_dmarc` TXT record `v=DMARC1; p=none;`). Wait until Resend shows **Verified**.
3. Create an **API Key** (sending access) in Resend and copy the key (`re_...`).
4. In **Gmail → Settings → See all settings → Accounts and Import → Send mail as → Add another email address**:
   - Email address: `hello@kaviyarasanj.com`
   - SMTP Server: `smtp.resend.com`
   - Port: `465` (SSL) or `587` (TLS)
   - Username: `resend`
   - Password: your Resend API key (`re_...`)
5. Gmail sends a verification code to `hello@kaviyarasanj.com` — Cloudflare forwards it right into your Gmail inbox. Enter the code and you're done!

> Note: Keep your existing SPF/DKIM records strictly matching what Cloudflare and Resend show in their dashboards so your emails pass SPF, DKIM, and DMARC checks and land in the inbox instead of spam.
# my-portfolio
