# Around Our Table

recipes and stories from our family kitchens.

Recipe bylines identify individual contributors; recipe titles omit possessive contributor names. Copyright notices credit the contributor. The repository and Pages path are now `around-our-table`. Local project files remain in `~/Projects/davis-family-cookbook` so the archived intake paths stay valid.

Public family cookbook: https://thescoobmeisterm.github.io/around-our-table/

## Work locally

`npm ci` → `npx playwright install chromium` → `npm run build` → `npm test`.
For a preview run `node scripts/serve.mjs`, then open http://127.0.0.1:4173/around-our-table/.

The static site is in `site/`. Only explicitly allowed site files enter `dist/`; notes, tests and source documentation are not published. Main-branch updates publish through GitHub Actions after browser tests pass.

## Add family recipes

Recipes sent in the Discord #cookbook channel can be transcribed into `site/recipes.json`. Start with an empty collection; never invent family provenance or recipes. Preserve provided quantities, temperatures, names and units. Ask about unclear handwriting or missing cooking instructions rather than guessing.

Each recipe needs `id` (unique lowercase hyphenated slug), `title`, `category` (Breakfast, Main dishes, Sides, Desserts, Breads, Drinks, Other), `ingredients` (array of strings), and `instructions` (array of strings). Optional: `contributor`, `servings`, `time`, `story`, `notes`.

Images live in `site/assets/recipes/`. Add `image` as a relative assets path, `imageAlt`, and `imageType` as `photo` or `generated`. Generated food images must be visibly labeled AI-generated food illustrations, never presented as the family's actual dish. Use recipe-specific ingredients and appearance for future image prompts. No external image service or paid generation is configured by this scaffold.

The page supports ingredient/name search, category filters, recipe dialogs and print layouts. Tests use an intercepted test-only recipe; it is not shipped as cookbook content.

## Legacy cookbook imports

The NAS import is documented in [the review queue](docs/nas-import-review.md): 106 recipe documents recovered: 81 original transcriptions and 25 explicitly marked editorial adaptations are published; none remain held from this manifest. There are 108 recipes total including Matt Davis’s two submissions. `intake/` stores originals and extraction manifests locally and is excluded from Git and the site build. No unrelated family photos are imported.

Imported records use `archiveText` (the complete original body, preserving line breaks and quantities), `archiveCategory`, `title`, `contributor`, `category`, and `id` instead of guessed ingredient/step splits. Archive entries are visibly identified as original transcriptions, not retested recipes. Build validation rejects unresolved legacy-font/private-use characters. Keep multi-part sauces, frostings, notes and yields intact. The owner authorized clearly labeled best estimates and reconstructed steps for the 25 reviewed records; these carry `editorialNotes` and `revisionStatus: editorially-adapted` and must not display the unmodified-transcription notice. Never estimate canning times, acidification guarantees or shelf stability. `tests/imported-catalog.spec.js` opens every imported record, verifies its full text and print copy, checks category counts, and generates a PDF of the longest entry.

New filter categories include Candy, Cookies, Frostings and Soups. Per owner approval, the seven formerly Internet-credited entries display `Greg Davis - adapted from an online recipe` using `creditLine`, with the unknown original source explicitly acknowledged. Preserve named outside sources in `sourceCredit` and `copyrightNotice`; never claim their original work is family-owned. `safetySources` links and `editorialNotes` must appear in both recipe and print views.

## Real-photo submissions

Generated recipe images display the exact owner-approved caption: **image cooked up by Matt using ai image generation**. A styled **Upload an actual photo** link beneath the image opens a GitHub issue with the recipe title and ID prefilled. It uses GitHub’s native image attachments and requires a GitHub account; no secret/token is shipped to the browser. This is a reviewed submission route, not a direct upload backend, automatic replacement, or automatically created PR.

The form requests an actual finished-dish photo, photographer credit, treatment disclosure and publication permission. It warns that attachments are public and location metadata should be removed before upload. After review, publish a metadata-stripped derivative, set `imageType: photo` (and `imageTreatment: AI filter` only when appropriate), remove stale `imageGeneration` data, and retain the photographer’s credit. The generated caption then disappears automatically. The upload control is omitted from printed copies; the image’s AI disclosure remains.

## Printing from the Home Screen app

In a saved Home Screen app, **Print recipe** offers **Open printable PDF** rather than relying on `window.print()`, which can silently do nothing in iOS standalone mode. Open the PDF, then use **Share → Print** in its viewer or Safari; it can also be saved. Regular browser printing is unchanged.

The build generates a PDF for every recipe using the same full recipe/print view. Install the build browser first with `npx playwright install chromium` after `npm ci`. PDFs are generated into `dist/assets/print/` and deployed with Pages, not checked into source. Browser tests simulate standalone mode; the physical iOS share/print sheet remains device verification.

## App and bookmark icons

The open-cookbook icon uses the site’s sage green, warm cream and terracotta palette. The editable master is `site/assets/icons/cookbook.svg`; `node scripts/generate-icons.mjs` regenerates favicon, opaque 180px iOS touch icon, 192/512px app icons and a separately padded maskable icon. Regeneration requires the existing Playwright Chromium installation and Python/Pillow.

`site/site.webmanifest` uses relative URLs for the GitHub Pages project path. iOS metadata supports Add to Home Screen with the Around Our Table label and standalone display. No offline support is claimed. In Safari, open the site, choose Share → Add to Home Screen; if an older icon was already saved, remove and re-add it. A physical iOS installation has not been verified by the automated tests.

## Privacy

The repository and website are public. Publish only approved recipes/photos/stories. Do not publish private contact details, personal correspondence, raw intake attachments or photo location metadata. Strip photo EXIF/location metadata before adding public assets. No accounts, analytics, database, or upload service is configured. Recipe intake currently happens through the cookbook chat, not a website submission form.
