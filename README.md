# Nil Patel: AI Automation & Web Apps

Services website built with [Astro](https://astro.build). It builds to plain static HTML, CSS and a little JavaScript, so it can be hosted anywhere for free.

## Edit the content

Almost everything on the page comes from one file:

- `src/data/profile.ts`: name, links, headline, problems, services, process steps, industries, results, about, FAQ and contact form topics.

Other files you may want to change:

- `public/og.png`: the 1200×630 preview image shown when the link is shared on LinkedIn, WhatsApp or X.
- `public/favicon.svg`: the browser-tab icon.

Before publishing, check these values in `profile.ts`:

- `formAccessKey`: turns on the contact form (see below).
- `siteUrl`: set it to your live address (for example `https://nilpatel.dev`) so shared links show the preview image.
- `phone`: empty on purpose so it stays off the public web. Fill it in to show it in Contact.
- `whatsapp`: your WhatsApp number with country code, digits only (for example `919876543210`).
  When set, a "Chat on WhatsApp" button appears in the hero and Contact, plus a floating
  WhatsApp button in the corner. `whatsappMessage` is the text the chat opens with.

## Contact form

A static site has no server of its own to send email, so the form posts to
[Web3Forms](https://web3forms.com), a free form service that works on any host
(250 messages a month on the free plan).

1. Open https://web3forms.com, enter the email address that should receive messages, and
   get the access key they email you.
2. Paste it into `formAccessKey` in `src/data/profile.ts`, then rebuild and deploy.
3. Send yourself a test message from the live site.

The key is meant to sit in the page; it only lets people send messages to you.
While `formAccessKey` is empty, the form still works: it opens the visitor's email app
with the message already filled in.

The form checks name, email and message before sending, and has a hidden honeypot
field to stop simple spam bots.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # writes the static site to dist/
npm run preview   # serves dist/ to check the production build
```

Needs Node.js 22.12 or newer.

## Deploy

Live at **https://nil-patel.pages.dev** (Cloudflare Pages project `nil-patel`, on the
pnil7877@gmail.com Cloudflare account).

Code: https://github.com/NilPatel14/portfolio

**Every push to `main` deploys automatically.** The GitHub Actions workflow in
`.github/workflows/deploy.yml` builds the site and uploads it to Cloudflare Pages. It
needs two repository secrets (GitHub repo, then Settings, then Secrets and variables, then Actions):

- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token with the **Cloudflare Pages: Edit** permission.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID.

Progress and logs are in the repo's **Actions** tab. To redeploy without a code change,
open the workflow there and click **Run workflow**.

You can still deploy straight from this computer if needed:

```bash
npm run deploy    # builds, then uploads dist/ to Cloudflare Pages
```

If Wrangler says you're not logged in, run `npx wrangler login` and click Allow in the browser.

To use your own domain later: Cloudflare dashboard, then Workers & Pages, then `nil-patel`,
then Custom domains. Then update `siteUrl` in `src/data/profile.ts` and `site` in
`astro.config.mjs`, and deploy again.

## What's on the page

- Hero with the offer, a free-consultation button and an animated diagram of what gets connected (where customers reach you, what the AI handles, which tools it updates). On phones it switches to a stacked version.
- Sound familiar?: four everyday problems the services solve.
- Services: six services, each with what's included and who it's good for, plus the industries served.
- How it works: the four steps from a free call to launch and support.
- Results: three case studies with the business outcome, and more projects.
- About, FAQ, and a contact form that takes email or phone.
- Light and dark themes. It follows the system setting, and the toggle remembers the visitor's choice.
- Respects "reduce motion" settings, has keyboard focus styles and a skip link, and has no horizontal scrolling from 390 px wide up.
