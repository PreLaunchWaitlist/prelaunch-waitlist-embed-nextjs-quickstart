# PreLaunch Waitlist Embed SDK — Next.js Quickstart

> **The fastest way to add a [waitlist form](https://prelaunchwaitlist.com) to your Next.js site.**

This repository provides a complete, copy-paste working example of the [PreLaunch Waitlist Embed SDK](https://prelaunchwaitlist.com/docs/embed/) integrated into a bare-bones Next.js static site. Use it to validate your startup idea in minutes with zero backend code.

For the full Next.js integration walkthrough, see the **[official Next.js platform guide](http://prelaunchwaitlist.com/docs/embed/#platform-nextjs)**.

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18.18-brightgreen.svg)](package.json)

---

## What's in this repo

| File / folder | Purpose |
|---|---|
| `app/page.tsx` | Beacon landing page — hero, features, CTA, footer |
| `app/layout.tsx` | Root layout with metadata and global CSS import |
| `app/components/WaitlistForm.tsx` | **The embed** — loads the PLW SDK via `<Script>` and calls `PLW.init()` |
| `app/globals.css` | Tailwind CSS directives |
| `next.config.ts` | Next.js config (`output: 'export'` for fully static builds) |
| `tailwind.config.ts` | Tailwind theme — brand colour palette (`#0ea5e9`) |
| `postcss.config.mjs` | PostCSS config for Tailwind CSS v3 |
| `tsconfig.json` | TypeScript config (Next.js defaults) |

The fictional demo product is **Beacon** — a hosted status-page tool for indie SaaS. Swap in your own copy and you have a production-ready waitlist page immediately.

---

## QuickStart

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18.18

### Steps

1. **Clone and install**

   ```bash
   git clone https://github.com/PreLaunchWaitlist/prelaunch-waitlist-embed-nextjs-quickstart.git
   cd prelaunch-waitlist-embed-nextjs-quickstart
   npm install
   ```

2. **Get your Project ID**

   Sign in to the [PreLaunch Waitlist dashboard](https://app.prelaunchwaitlist.com/), open your project, and copy the **Project ID** shown at the top of the page.

3. **Drop in your Project ID**

   Open `app/components/WaitlistForm.tsx` and replace `YOUR_PROJECT_ID`:

   ```ts
   (window as any).PLW?.init({
     projectId: 'YOUR_PROJECT_ID',  // ← paste here
     ...
   });
   ```

4. **Start the dev server**

   ```bash
   npm run dev
   # → http://localhost:3000
   ```

   Submit the form and check your dashboard — the subscriber appears instantly.

5. **Build for production**

   ```bash
   npm run build
   # output → out/
   ```

   Deploy the `out/` folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.).

---

## How the embed works

The SDK is loaded via Next.js's built-in `<Script>` component with `strategy="afterInteractive"`, so it fires after the page hydrates — the recommended pattern for Next.js.

```tsx
// app/components/WaitlistForm.tsx
'use client';
import Script from 'next/script';

<Script
  src="https://prelaunchwaitlist.com/v1/plw.js"
  strategy="afterInteractive"
  onLoad={initPLW}   // ← primary init point
/>
```

`PLW.init()` is also called in a `useEffect` as a fallback for when the SDK script is already cached from a previous navigation. See the full [Next.js platform guide](http://prelaunchwaitlist.com/docs/embed/#platform-nextjs) for more details.

---

## ⚙️ Advanced Configuration

The SDK supports custom success callbacks, error handling, and arbitrary metadata. For the full API reference and advanced configuration options, visit the **[Official Embed SDK Documentation](https://prelaunchwaitlist.com/docs/embed/#init-options)**.

---

## Customising the example

- **Copy** — all product copy lives in `app/page.tsx`. Search for `Beacon` and replace.
- **Colours** — the Tailwind theme in `tailwind.config.ts` defines the `brand` colour palette. Change `#0ea5e9` to your brand colour.
- **Extra fields** — add `name="fieldName"` to any input inside `#waitlist-form` and the SDK captures it automatically. See [custom fields docs](https://prelaunchwaitlist.com/docs/embed/#custom-fields).
- **Metadata** — tag subscribers with plan tier, A/B variant, etc. via the `metadata` option. See [metadata docs](https://prelaunchwaitlist.com/docs/embed/#metadata).

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js dev server at `http://localhost:3000` |
| `npm run build` | Build static export to `out/` |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across all files |

---

## Contributing

Contributions, bug reports, and platform guides are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for how to get started.

---

## License

Apache 2.0 — see [LICENSE](LICENSE) for details.

---

> Built with ♥ using [PreLaunch Waitlist](https://prelaunchwaitlist.com) — the fastest way to validate your next idea.

