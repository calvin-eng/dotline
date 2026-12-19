# Dotline website reconstruction

This is a **working reconstruction for review** from the supplied `index.tsx`. It is not a complete Lovable export. The original files remain unchanged. Confirm the missing assets and company copy before publishing.

## What is included

- React, TypeScript, Vite and Tailwind CSS.
- The supplied home route's sections, project categories, filtering and slideshow behavior.
- Replacement navigation, icons and quote form. The form opens an email draft addressed to the email in the supplied route. It does not send a message or report delivery.
- A provisional gold, charcoal and cream theme in `src/styles.css`. Original styles and font files were unavailable, so visual fidelity is unverified.
- 36 images recovered from the rendered Lovable preview and stored in `public/assets/`. See `docs/asset-recovery-report.md`.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Build and inspect the production output with

```sh
npm run build
npm run preview
```

The build type-checks the source and writes `dist/`. No environment variables are required by this reconstruction. The email draft uses the address in the provided source. Confirm it with the client before launch.

## Browser checks

Install Google Chrome on the machine running the checks, then run

```sh
npm run test:browser
```

The script starts a local Vite server and opens headless Chrome. It checks navigation, project filters, anchor targets, restored image decoding, rendered images, desktop and mobile interactions, tablet and mobile overflow, and browser errors. It does not send email or verify third-party sites. For visual approval, compare the finished site against the original preview at multiple screen sizes.

## Assets

Image masters are preserved in `assets-originals/`, outside the public build.
The site serves the files in `public/assets/`. Some photographs use optimized
WebP copies, while small images and logos retain their original formats.

To replace an image, place the new file in `public/assets/`, preserve its
master in `assets-originals/`, then update its URL, width, height and optional
`position` in `src/imageAssets.ts`. Use values such as `"center top"` for
`position` when a photograph needs a different focal point. Layout components
use this shared mapping. Update `docs/assets.json` to keep the inventory current.

The restored images are in public/assets/. docs/assets.json records their dimensions, source and route associations. The nine older candidates were compared with the preview images and are no longer used by the site. The unused hero-construction.jpg import from the supplied route was not recoverable. See docs/asset-recovery-report.md for details.

## Obtain the complete source

In the Lovable project, use the GitHub integration to export and sync the project to a repository you control. Clone or download that repository as a separate copy. See the [Lovable GitHub guide](https://docs.lovable.dev/integrations/github). The preview and a route file cannot provide the full repository.

Request the complete source tree, including the package manifest and lockfile, Vite and TypeScript configuration, global styles, route configuration, Navbar, Icon and ContactForm components, all asset JSON files and original image binaries. If the project uses Lovable Cloud or another backend, also obtain the relevant schema, functions, storage files and a description of integrations through the project owner's export process. Code sync alone does not establish that the backend has been migrated. See [Lovable Cloud](https://docs.lovable.dev/features/cloud).

Compare the export with this reconstruction before merging changes. The supplied route imports TanStack Router and references custom components, CSS utilities and image metadata. This reconstruction uses a single Vite entry point because only the root route was supplied. The full dependency list, original fonts, contact submission behavior and any backend remain unknown.

## Hosting recommendation

If the complete export builds to static files and the quote flow can remain email-based, use **Cloudflare Pages** with GitHub integration. Its free plan may be sufficient for a modest static site, subject to current limits. The reconstruction has no database or server runtime. Reassess if the export reveals server functionality.

| Option | Fit |
| --- | --- |
| Cloudflare Pages | Preferred for this static site, with Git builds and custom domains. |
| Netlify | Suitable alternative with Git builds. The free plan has a monthly credit limit. |
| GitHub Pages | Static hosting with a GitHub Actions build workflow. Project subpaths require adjusting Vite's base and asset paths. Review its usage limits before choosing it for a business site. |
| Vercel | Supports Vite, but its Hobby plan is restricted to personal, non-commercial use. Evaluate a paid plan for this business site. |

Provider plans can change. References are [Cloudflare Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/), [Cloudflare limits](https://developers.cloudflare.com/pages/platform/limits/), [Netlify Vite](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/), [Netlify plans](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [Vercel Vite](https://vercel.com/docs/frameworks/frontend/vite) and [Vercel fair use](https://vercel.com/docs/limits/fair-use-guidelines).

## Planned deployment and domain connection

These are proposed steps for use after approval. No deployment or DNS changes have been made.

1. Confirm the full export, image rights and associations, company details, contact channels and quote workflow. Run the build and browser checks.
2. Create a GitHub repository and push the reviewed source manually. Keep generated `dist/` and `node_modules/` out of the repository.
3. In Cloudflare Pages, import the repository and select the production branch. For this reconstruction use `npm run build` and output directory `dist`. Future pushes trigger builds through Git integration.
4. Once the generated site has been reviewed, add the desired hostname under the Pages project's Custom domains. For a subdomain such as `www.example.com`, the provider normally requests a CNAME to the assigned `<project>.pages.dev` hostname. Use the actual assigned value. For an apex domain, Cloudflare Pages requires the domain to be a Cloudflare zone with its nameservers delegated to Cloudflare. Review existing mail and other DNS records with the domain owner before any delegation change.
5. Wait for the provider to finish domain validation and managed HTTPS. Verify the chosen hostname and any desired redirect after approval. See [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

Do not change DNS, purchase services or publish without approval.

## Review before publication

Company descriptions, registration claims, staff qualifications, project names and contact details came from the supplied route and have not been independently verified. Confirm them with Dotline. The source's original quote form was not supplied, so the replacement uses an email draft. The map and WhatsApp links remain as supplied and should be confirmed. The original design, imagery and backend behavior cannot be fully verified until the export arrives.

## Test results

The TypeScript and Vite production build passed locally. The automated Chrome checks passed against the reconstruction. External destinations and real email delivery were not verified. The Lovable preview URLs could not be opened by the web reader, so no visual comparison was possible.
