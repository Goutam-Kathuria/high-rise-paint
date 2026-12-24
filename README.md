# High Rise Painting Group

Next.js App Router and TypeScript. Use Node.js 22 LTS or newer and npm.

## Development

Run `npm ci` followed by `npm run dev`. For local inspection of the static export, run `npm run build` and `npm start`.

## Launch on a custom domain

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin, without a path. The default is the private review URL. Rebuild so canonical links, Open Graph URLs, structured data and the sitemap all point to your live site.

```sh
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
node scripts/check.mjs
```

Upload the contents of `out/` to the web root. Keep the `_next` folder and subdirectories intact. Use directory indexes and configure missing paths to serve 404.html with a 404 status. The site uses root-relative paths.

## Editing

- `app/data.ts` contains the route catalogue, business details, gallery and service copy.
- `app/content.tsx` and `app/ui.tsx` contain the page layouts and interactive components. The project uses native page transitions where supported. Reduced-motion settings disable motion.
- `app/style.css` defines the palette, animation and breakpoints. The original logo combines `public/mark.svg` with the wordmark in `app/icons.tsx`.
- Images in `public/img` are illustrative. Replace with authorised photos before presenting them as work by the business. The animated painting process uses a fitted mask in `public/wall-mask.svg`. Changing that photo also requires updating its mask.
- The quote form opens a prefilled WhatsApp chat or an email draft. The visitor sends the enquiry from their chosen app. Confirm that the configured business number is registered for WhatsApp. No submission database, SMTP credentials or tracking service is included.
- Verify service descriptions and areas with the business before public launch. The preview host is private. The phone, email, address and ABN are supplied by the customer.

## Editing the business information

Edit `app/business.ts` to update the About page, reasons to choose the company, social URLs, reviews and opening hours. The current reviews and opening hours are placeholder content for the owner-only design preview. Visible placeholder labels have been removed at the owner’s request. Before any public hosting, replace those quotes with genuine customer-approved reviews and verify business hours (or remove those sections). The responsive review carousel automatically accommodates additional reviews. The hero photo slideshow rotates every five seconds and supports manual selection (click the selected thumbnail to pause or resume). The site does not include example reviews or hours in structured data. The social links currently point to the platform homepages.

The embedded Google map and its external link use the address in `app/data.ts`. If the address changes, update the structured postal fields in `app/layout.tsx` as well. The interactive map requires an internet connection.
