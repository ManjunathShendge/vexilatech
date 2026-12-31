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

The site runs on Cloudflare Workers through the [OpenNext adapter](https://opennext.js.org/cloudflare). Cloudflare's Next.js support has moved from Pages to Workers, and the contact form's API route needs a server runtime. Config is in `wrangler.jsonc` and `open-next.config.ts`.

```bash
npx wrangler login     # once, opens the browser
npm run preview        # build + run locally in the Workers runtime (http://localhost:8787)
npm run deploy         # build + deploy to <name>.<subdomain>.workers.dev
```

**Environment variables**

- `NEXT_PUBLIC_*` values are inlined at build time. Put them in `.env.production` (local deploys) or in the build variables of a Git-connected build.
- Server secrets are read at runtime. Set them once per Worker:

  ```bash
  npx wrangler secret put SUPABASE_URL
  npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
  npx wrangler secret put RESEND_API_KEY
  npx wrangler secret put ENQUIRY_NOTIFY_TO
  npx wrangler secret put ENQUIRY_FROM_EMAIL
  ```

**Git-connected builds (optional):** Cloudflare dashboard → Workers & Pages → Create → Import a repository. Build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`.

**Custom domain:** Worker → Settings → Domains & Routes → Add custom domain. Then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

Image optimisation uses the `IMAGES` binding (Cloudflare Images).
