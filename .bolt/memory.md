# Project memory

## Product intent & audience

- One-page e-commerce demo site for "Nawra Boutique", rebuilt from an original single-file HTML page into Next.js; now expanding into a multi-page site.
- Bilingual audience: English/Arabic toggle switches all content and flips to RTL for Arabic, including all new pages.
- Home features: product browsing with category filters (bags, skincare, shoes, accessories, home), working cart (add/edit quantity/remove), demo checkout (name, phone, shipping details, delivery address), order confirmation, newsletter signup.
- Footer links now resolve to real routes: category pages (Bags, Skincare, Shoes, Accessories), company pages (Our Story, Stockists, Journal, Careers), support pages (Shipping, Returns, Care Guide, Contact).
- Audience: boutique shoppers; realistic demo quality rather than toy prototype.

## Brand personality & voice

- Elegant, warm boutique aesthetic; polished and production-worthy rather than generic.
- Friendly, polite microcopy (e.g., gracefully handles duplicate newsletter signup).

## Visual design & UX direction

- Palette: soft cream-and-sand hero tones, dark footer.
- Serif accent font wired via Tailwind v3 config (not v4 `@theme` — project uses Tailwind v3).
- Layout: sticky header with wordmark + cart icon (live item count) + language toggle; hero; filterable product grid; brand story section; newsletter; footer.
- New pages share a common page-framing component and reuse the same header/footer, keeping consistent styling.
- Header nav links ("Products", "About", "Contact") deep-link to home sections and work correctly when clicked from any new page.
- Cart opens in a drawer; checkout includes shipping info fields (street address, city), delivery timing choice, and free-shipping details.
- Order confirmation shows order number, customer name, delivery address, estimated delivery time, and total.
- Product images: original attachment images were unrecoverable; licensed stock photos matched per product.

## Decisions, constraints & rationale

- Stack: Next.js (App Router), JSX, Tailwind CSS v3, shadcn/ui, lucide-react. Global tooling preferences in `.bolt/prompt` (avoid extra UI packages).
- New pages live in route folders with a shared layout; language state is passed from the layout into the shared header and each page's content so the toggle controls everything globally.
- Persistence: Supabase removed at user request; replaced with in-memory local mock store. Cart/orders/newsletter reset on reload.
- Order type includes address fields in two matching locations; edits applied by reading the store file first to keep patterns consistent.
- Cart state uses a clean subscription-based store pattern (rewritten after a flawed first draft).
- Verified with type checks, lint, and production build after each feature addition, including after adding all footer routes.

## Open questions & assumptions

- Real payment integration is out of scope; checkout is demo-only.
- Non-persistence acceptable for now; browser storage or a database can be re-added later.
- Exact original product images unavailable; stock-photo substitutions assumed acceptable.
- Company/support pages (Journal, Careers, Stockists, etc.) are bilingual but content is largely static; depth/copy may warrant review.
- Arabic translations on footer links done; other copy quality may still warrant native review.