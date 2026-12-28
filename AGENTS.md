<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). >
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- `chat.md` at the root is the user's central project-context file: read it before every task and update it after new info or completed work (user requirement).
- Keep product-template assets and reference specifications in `src/lib/product-template.ts`, with its UI scoped under `.product-master`; this isolates the reusable product template from the existing contact page.
- Keep standalone portfolio data in `src/lib/projects.ts` and styles under `.projects-portfolio` / `.pp-*`; this preserves the existing contact and product presentations.
- Keep About Us reference data in `src/lib/about.ts`, interactive continuation sections in `src/components/about-customization.tsx`, and styles under `.about-us` / `.au-*`; this isolates the reference presentation and customization state from existing pages.
- Keep category-master (Tables) data in `src/lib/category.ts` and styles under `.category-master` / `.cm-*`; isolates it from other pages.
- Keep sub-category (Dining Tables) data and filter logic in `src/lib/subcategory.ts` and styles under `.subcategory-master` / `.sc-*`.
- Site hierarchy comes from the catalogue Excel, stored in `src/lib/sitemap.ts`; pages switch from Coming Soon to a master template via `liveCategories`/`liveSubcategories`, so templates are reused, not copied per page. Styles under `.catalogue-pages` / `.cp-*`.
- Catalogue-sheet product data lives in `src/lib/catalogue-products.json`, read only on the server (`catalogue-products.server.ts`/`.functions.ts`); keeps the ~1 MB list out of the browser bundle.
- Animation concept demos live under `/animation-preview` — hub index plus one page per concept (`hero`, `fabrication`, `product-3d`, `constellation`, `map`, `gauges`) in `src/components/animation-demo.tsx`, styles scoped under `.animation-demo` / `.ad-*`. The same file exports the shared motion components (`HeroCanvas`, `FabricationMotionSection`, `ProductViewer`, `Constellation`, `ProjectMap`, `Gauge`) embedded in the real contact, Tables category, product template, and projects pages via an `.ad-vars` wrapper.
