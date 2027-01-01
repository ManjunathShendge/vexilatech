This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deploying to Cloudflare

Production builds are a **static export** (`out/`) served from Cloudflare Workers static assets. Pages cost no Worker CPU, which keeps the site within the free plan's limits. A small Worker (`src/worker.ts`) handles only `/api/enquiry`, the contact form. In `next dev`, the same handler is served by `src/app/api/enquiry/route.dev.ts`, which production builds ignore.

```bash
npx wrangler login     # once, opens the browser
npm run preview        # static build + run locally in the Workers runtime
npm run deploy         # static build + deploy
```

Pushes to `main` deploy automatically through Cloudflare Workers Builds (build command `npm run build`, deploy command `npx wrangler deploy && node scripts/indexnow.mjs`; other branches run `npx wrangler versions upload`).

**IndexNow**

After every production deploy, `scripts/indexnow.mjs` submits every URL in `out/sitemap.xml` to [IndexNow](https://www.bing.com/indexnow), which feeds Bing (and through it Copilot), Yandex, Naver, Seznam and Yep. Google ignores IndexNow. The key is proven by `public/<key>.txt`, so it is public by design. Submissions show up in Bing Webmaster Tools under IndexNow.

```bash
npm run indexnow                          # resubmit the whole sitemap (needs a prior build)
node scripts/indexnow.mjs /insights/slug  # submit specific paths only
INDEXNOW_SKIP=1 npm run deploy            # deploy without pinging
```

**Environment variables**

- `NEXT_PUBLIC_*` values are inlined at build time. Put them in `.env.production` or in the build variables in the Cloudflare dashboard.
- Contact form secrets are read by the Worker at runtime. Set them once:

  ```bash
  npx wrangler secret put SUPABASE_URL
  npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
  npx wrangler secret put RESEND_API_KEY
  npx wrangler secret put ENQUIRY_NOTIFY_TO
  npx wrangler secret put ENQUIRY_FROM_EMAIL
  ```

**Static export notes:** images are served as-is (`images.unoptimized`), so keep screenshots reasonably sized. `scripts/fix-export-segments.mjs` works around a Windows-only Next.js export bug and does nothing on Linux.
