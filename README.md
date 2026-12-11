# Quil

A product-catalog starter template built on **Next.js App Router**, **Supabase**,
and **Netlify**. Originally built as an AliExpress affiliate site; the affiliate
source proved unsustainable (constant data rot, unstable listings, low-trust
inventory), so the project is now maintained as a reusable skeleton.

## What's included

- **Next.js App Router + TypeScript** - file-based routing, server components, typed end to end
- **i18n in 30+ locales** - next-intl with per-locale JSON in `messages/` (ar, bn, cs, de, en, es, et, fa, fi, fr, hi, hu, id, it, ja, ko, ml, ms, ne, nl, no, pl, pt, ru, sr, sv, ta, th, tl, tr, ur, vi, yue, zh)
- **Supabase data layer** - `lib/supabase.ts` client, product types in `lib/product-types.ts`
- **Product UI components** - search, filtering, pagination, grid/list view toggle, size selector, unit conversion, spec tables, tabs, similar items, affiliate link handling
- **SEO plumbing** - `app/sitemap.ts`, `robots.txt`, `llms.txt`, IndexNow workflow (`.github/workflows/indexnow.yml`), JSON-LD product schema, per-locale metadata
- **Netlify deploy config** - `netlify.toml` + edge security function
- **Translation pipeline scripts** - batch translation of messages, products, specs and ingredients via DeepL (`scripts/`)
- **PWA assets** - manifest, icons, favicon set

## Using it as a template

The data layer is the only thing coupled to the original use case. To reuse:

1. **Swap the Supabase schema for your own data source** - a curated catalog, a static dataset, or any platform with a stable API. Learn from this project's history: pick a source that doesn't churn daily.
2. Adjust `lib/product-types.ts` to match your data shape.
3. Update `app/[locale]/products/` components as needed - most are source-agnostic.
4. Keep or replace the translation pipeline in `scripts/` (requires a DeepL API key in `.env.local` - never commit it).
5. Deploy to Netlify or adapt `netlify.toml` for your host.

Everything in `app/components/` and `lib/` is designed to be reusable; the
affiliate-specific parts (affiliate disclosure, affiliate links component) can
be deleted outright if you don't need them.

## Environment variables

Copy `.env.local.example` (or create `.env.local`) with:

- `NEXT_PUBLIC_SUPABASE_URL` - your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - your Supabase anon key (safe to expose, protected by RLS)
- `DEEPL_API_KEY` - only needed for the translation scripts

## Status

Not actively developed. It works, it's honest about its history, and PRs are
welcome if you find it useful. Good first issues are tagged for anyone who
wants to help.

## License

MIT - see [LICENSE](LICENSE).
