# Around Our Table

recipes and stories from our family kitchens.

Recipe bylines identify individual contributors; recipe titles omit possessive contributor names. Copyright notices credit the contributor. The existing repository and Pages URL are preserved for continuity.

Public family cookbook: https://thescoobmeisterm.github.io/davis-family-cookbook/

## Work locally

`npm ci` → `npx playwright install chromium` → `npm run build` → `npm test`.
For a preview run `node scripts/serve.mjs`, then open http://127.0.0.1:4173/davis-family-cookbook/.

The static site is in `site/`. Only explicitly allowed site files enter `dist/`; notes, tests and source documentation are not published. Main-branch updates publish through GitHub Actions after browser tests pass.

## Add family recipes

Recipes sent in the Discord #cookbook channel can be transcribed into `site/recipes.json`. Start with an empty collection; never invent family provenance or recipes. Preserve provided quantities, temperatures, names and units. Ask about unclear handwriting or missing cooking instructions rather than guessing.

Each recipe needs `id` (unique lowercase hyphenated slug), `title`, `category` (Breakfast, Main dishes, Sides, Desserts, Breads, Drinks, Other), `ingredients` (array of strings), and `instructions` (array of strings). Optional: `contributor`, `servings`, `time`, `story`, `notes`.

Images live in `site/assets/recipes/`. Add `image` as a relative assets path, `imageAlt`, and `imageType` as `photo` or `generated`. Generated food images must be visibly labeled AI-generated food illustrations, never presented as the family's actual dish. Use recipe-specific ingredients and appearance for future image prompts. No external image service or paid generation is configured by this scaffold.

The page supports ingredient/name search, category filters, recipe dialogs and print layouts. Tests use an intercepted test-only recipe; it is not shipped as cookbook content.

## Legacy cookbook imports

The NAS import is documented in [the review queue](docs/nas-import-review.md): 106 recipe documents recovered, 81 published and 25 held for review. `intake/` stores originals and extraction manifests locally and is excluded from Git and the site build. No unrelated family photos are imported.

Imported records use `archiveText` (the complete original body, preserving line breaks and quantities), `archiveCategory`, `title`, `contributor`, `category`, and `id` instead of guessed ingredient/step splits. Archive entries are visibly identified as original transcriptions, not retested recipes. Build validation rejects unresolved legacy-font/private-use characters. Keep multi-part sauces, frostings, notes and yields intact; do not infer absent quantities. `tests/imported-catalog.spec.js` opens every imported record, verifies its full text and print copy, checks category counts, and generates a PDF of the longest entry.

New filter categories include Candy, Cookies, Frostings and Soups. Source attributions such as Internet, branded packaging and explicit outside copyrights are review gates, not family contributor names or permission to claim family ownership.

## Privacy

The repository and website are public. Publish only approved recipes/photos/stories. Do not publish private contact details, personal correspondence, raw intake attachments or photo location metadata. Strip photo EXIF/location metadata before adding public assets. No accounts, analytics, database, or upload service is configured. Recipe intake currently happens through the cookbook chat, not a website submission form.
