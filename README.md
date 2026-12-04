# Medha Counselling and Guidance website

Next.js App Router site for Dr. B. Naresh Rao and Medha Counselling and Guidance (MCG), with English, Telugu and Hindi locale routes. The contact form uses React Hook Form and a shared Zod schema for client and server validation.

## Run locally

Use Node.js 20.9 or newer. Copy `.env.example` to `.env.local`, fill the values described below, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000/en`. The locale middleware also redirects `/` according to the saved locale preference, browser language, then English.

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: production origin, such as the deployed site origin. It enables canonical URLs, hreflang metadata and a populated sitemap. No domain was supplied, so it is blank by default.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile site and secret keys. Both must be configured before the form accepts submissions.
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`: server-side Resend settings. The contact route validates input, checks the honeypot, applies per-IP rate limiting, verifies Turnstile, then sends the enquiry. Without these values it returns a translated failure state and asks the visitor to call.

The contact form does not store enquiries in the website. The in-memory limiter is best-effort on a serverless host; use an edge or shared store if a deployment needs distributed rate limits.

## Build checks

```bash
npm run i18n:check
npm run typecheck
npm run build
```

## Deploy

Import this folder as a Vercel project, set the environment variables above, and deploy with the standard Next.js build. Other Node hosts can use `npm run build` followed by `npm run start`. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before deployment.

## Editing content

- Dr. Rao's name, title, qualifications and all currently missing owner fields are centralized in `config/site.ts`.
- Page copy and interface text live in `messages/en.json`, `messages/te.json` and `messages/hi.json`.
- Lists and FAQs live under `content/{locale}/`. The article template under `content/_templates/` is not published.
- Telugu and Hindi files are marked `REQUIRES NATIVE REVIEW`. Have a native language reviewer approve wording before launch.
- Images shown publicly are in `public/images/`; selected source originals are preserved in ignored `raw-assets/`.

## Owner review

`CONTENT_TODO.md` records missing details, the configured empty fields, the pending native-language review, and legal review. Legal copy is draft material and `legal.reviewed` remains `false`; the public site does not show a draft banner.
