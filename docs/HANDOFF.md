# Client handoff

## Deliverables

- Source repository with `package-lock.json`, `.env.example`, and these maintenance documents.
- A fresh `dist.zip` built from the same source revision, if the client is deploying immediately.
- Access to the hosting control panel, domain/DNS, company inbox, and Git repository, transferred through the agreed account process.

## Acceptance checks

- Run `npm ci`, `npm run check`, `npm run test:php`, and `npm run dist` from a clean checkout.
- Review desktop and phone layouts, navigation, all four product pages, and industry details.
- Confirm real delivery from both forms on the PHP host.
- Confirm the canonical domain and company contact details.
- Install and verify the generated HTTPS/canonical redirects and security headers on the actual host; Nginx does not apply `.htaccess`.
- Purge stale Cloudflare HTML, robots and sitemap caches, then run the live audit.
- Transfer Search Console ownership, submit the sitemap and inspect indexing/canonical selection using [SEO.md](SEO.md).
- Configure form rate limits and complete the operational checks in [SECURITY.md](SECURITY.md).
- Record the source revision and deployment date, and retain the previous deployment for rollback.

## Content items to confirm with the client

The homepage figure of **three global technology partners** now matches the directory: Auxivo, LEICE and Epochal H.E (Guangzhou Epochal Hydrogen Electric Technology). Epochal's official website has not been confirmed, so its cards link to the contact and partners pages instead; set `website` in `src/content/partners.ts` and `src/content/home.ts` once it is supplied.

Product specifications, certifications, and performance claims still need approved manufacturer material. The product pages currently explain that detailed technical values will be published from approved documentation.

Confirm permission to transfer and publish the supplied product photographs, partner logos, globe textures, and Helvetica font files. License or ownership records for those assets are not included in this repository.

## Supported scope

This is an English-language marketing site with enquiry forms. No Turkish translation, CMS, online checkout, CRM connection, analytics integration, attachment delivery, or visitor email confirmation is implemented. Outbound LiDAR and power-supply links go to Think Metric.

The code cleanup prepares the source for maintenance and handoff. Hosting credentials, domain ownership, actual inbox delivery, and client content approval remain part of deployment acceptance.
