# Voortgang: Dorpshuis Schermerhorn naar Astro + Sanity

_Bijgewerkt: vrijdag 18 december 2026. Fase 6 (build-only) klaar; volgende stap: fase 7 (afronding voor de klant)._

## Doel

De statische HTML-site omzetten naar Astro met Sanity als CMS, zodat de stichting zelf teksten,
afbeeldingen, mededelingen en documenten kan aanpassen, met een preview (staging) waarin ze
wijzigingen live zien voordat ze publiceren.

## Gemaakte keuzes

| Onderwerp | Keuze |
|---|---|
| Live-site | Statisch (Astro), opnieuw gebouwd na publiceren in Sanity |
| Preview/staging | Zelfde codebase als SSR-site op Netlify (`PREVIEW=true`), toont concepten via de Presentation-tool |
| Datasets | Eén dataset `production`; concepten zijn de staging-laag |
| Hosting | Nu Netlify. Live-site later naar Hostinger; preview blijft op Netlify (Hostinger draait geen Node) |
| Build-trigger | Via GitHub Actions (Sanity-webhook + nachtelijke build), zodat de verhuizing naar Hostinger alleen het deploydoel verandert |
| Live-hosting | De live site gaat bij de livegang naar Hostinger; tot dan bouwt de workflow alleen (geen deploy) en blijven de Netlify-instellingen van de live site ongewijzigd |
| Sanity-organisatie | "Remco Jonk" (later eventueel overdragen aan de stichting) |
| Contentmodel | Vaste velden per pagina (geen vrije page-builder) |
| Alleen-lezen | Alleen de Statuten (vergrendeld; alleen beheerders kunnen wijzigen, depubliceren of verwijderen) |
| Mededelingen | Aparte lijst die na de datum (of eindtijd) automatisch van de homepage verdwijnt; in de Studio onder Pagina's → Homepage |
| Hoofdmenu en formuliervragen | Blijven in code (vaste routes, gekoppeld aan de Google Sheet) |
| Visual Editing | Met `@sanity/astro` (alleen het `<VisualEditing />`-component, niet de volledige integratie); ook als template voor andere projecten |
| Oude HTML-site | Gearchiveerd in `archief/html-site/` (op `astro-sanity`; `master` heeft hem nog in de root) |

## Gegevens

- **Branch:** `astro-sanity` (gepusht). `master` en de live site op Netlify zijn niet aangeraakt
- **Sanity-project:** `4tjgoeqr`, dataset `production` (public; concepten blijven afgeschermd)
- **Studio:** https://dorpshuis-schermerhorn.sanity.studio/ (tab "Voorbeeld" = Presentation-tool)
- **Previewsite (Netlify):** https://sanity-dorpshuisschermerhorn.netlify.app (`PREVIEW=true`, `noindex`)
- **Mappen:** `web/` (Astro-site), `studio/` (Sanity Studio), `archief/html-site/` (oude site); `netlify.toml` in de root bouwt vanuit `web/`
- **Tokens:** read-token in `web/.env` en op de Netlify-previewsite, write-token in `studio/.env` (`.env` wordt genegeerd door git)
- **Netlify-variabelen previewsite:** `PREVIEW=true`, `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`, `SANITY_STUDIO_URL=https://dorpshuis-schermerhorn.sanity.studio`. De live site krijgt géén `PREVIEW` en géén token
- **Studio-variabele:** `SANITY_STUDIO_PREVIEW_URL` in `studio/.env` (nu de Netlify-previewsite)
- **CORS-origins (met credentials):** `http://localhost:3333`, `http://localhost:4321`, `https://sanity-dorpshuisschermerhorn.netlify.app`
- **Studio deployen:** `cd studio && npm run deploy` (CLI moet ingelogd zijn: `npx sanity login`)
- **Types bijwerken na schema- of querywijziging:** `cd studio && npx sanity schema extract --force && npx sanity typegen generate`

## Gedaan

| Fase | Wat | Commit |
|---|---|---|
| 1 | Huidige site 1-op-1 naar Astro (`web/`), pixel-identiek gecontroleerd; oude `.html`-URL's (QR-code) sturen door via `web/public/_redirects` | `d9b9c37`, `be69534` |
| 2 | Sanity-project + Studio met schema's, menustructuur, Nederlandse interface, rechten (vergrendelde Statuten, singletons niet verwijderbaar) | `be6a8cc` |
| 3 | Alle content geïmporteerd als **concepten** (21 documenten, 3 afbeeldingen, PDF begroting); tekst van alle documenten teken voor teken gecontroleerd | `8f859f5` |
| 4 | Site haalt alle content uit Sanity; documenten krijgen automatisch een pagina (`[slug].astro`); mededelingen verlopen automatisch; Statuten-nummering gecorrigeerd (blokstijl "Vervolg van vorig lid" + lijsten met letters); Studio opnieuw gedeployd | `32dba70` |
| – | Remco heeft de concepten gecontroleerd; alle 21 documenten **gepubliceerd** (18-12) | – |
| – | Mededelingen in de Studio onder Pagina's → Homepage | `81d9990` |
| 5 | Visual Editing: Presentation-tool (tab "Voorbeeld") met document-naar-URL-koppeling; conceptmodus via `/api/draft-mode/enable/` en `/disable/` (alleen bij `PREVIEW=true`); stega-filter; `<VisualEditing />` + knop "Conceptmodus verlaten" | `20768c1` |
| 5 | Hero- en galerijafbeeldingen klikbaar in Visual Editing (`data-sanity`) | `6c9d7b7` |
| 5 | Oude HTML-site naar `archief/html-site/`; `netlify.toml` (bouwen vanuit `web/`) | `0e25333`, `cd25e75` |
| 5 | Ongebruikt footer-deel uit `web/src/content/site/nl.json`; `noindex` op de previewsite | `14b2286`, `fd60cd3` |
| 5 | Netlify-previewsite live; CORS ingesteld; Studio wijst naar de previewsite; door Remco getest in de Studio | – |
| 6 | GitHub Actions-workflow `.github/workflows/live-site.yml`: test + build van de live site (alleen gepubliceerde content), artifact `live-site`; nog geen deploy | `82f1edc` |

Controle fase 4 (gebouwd uit de concepten): alle pagina's behalve de homepage over de volledige lengte
pixel-identiek, desktop en mobiel. Homepage: alleen het verlopen blok "Informatieavond" is weg.
Tests: website 27/27, Studio 24/24. Type-checks en schemavalidatie: 0 fouten.

Controle fase 5: website 45 tests, Studio 28 tests, type-checks 0 fouten. Op de previewsite: alle 9 pagina's 200,
oude `.html`-links sturen door, conceptroutes reageren (401 zonder geheim), gewoon bezoek en een zelfgezette
perspectief-cookie tonen geen concepten, conceptmodus geeft bewerkinfo zonder vervuilde `<title>`/`<meta>`.
De live build bevat geen conceptroutes, geen `noindex` en laadt geen Visual Editing-code.

Controle fase 6: eerste run van de workflow (push naar `astro-sanity`) geslaagd in 1 minuut: 45 tests, 9 pagina's,
artifact `live-site` (1,3 MB). https://github.com/remcoj89/dorpshuisschermerhorn/actions/runs/50270266426

## Hoe Visual Editing werkt (ook als template)

- **Twee varianten, één codebase:** live = statisch; preview (`PREVIEW=true`) = server-rendered en toont concepten
  na de handshake met de Studio. De conceptroutes worden alleen bij `PREVIEW=true` geïnjecteerd (`astro.config.mjs`).
- **Beveiliging:** de enable-route valideert het geheim van de Studio (`@sanity/preview-url-secret`) en zet naast de
  perspectief-cookie een httpOnly-bewijscookie (hash van het read-token). Zonder dat bewijs geen concepten
  (`web/src/sanity/draft-mode.ts`).
- **Stega:** onzichtbare bewerkinfo in teksten, alleen in conceptmodus. `web/src/sanity/stega.ts` houdt velden
  die de code vergelijkt of in attributen zet (o.a. `kind`, `breadcrumb`, Portable Text-opmaak, `alt`) schoon;
  `<title>`/`<meta>` worden met `stegaClean` opgeschoond.
- **Afbeeldingen:** `editAttribute()` (`web/src/sanity/edit-attribute.ts`) geeft in conceptmodus een `data-sanity`-attribuut;
  nieuwe afbeeldingen krijgen er zo één regel bij.
- **Studio:** `studio/lib/presentation.ts` bepaalt per documenttype op welke pagina('s) het staat. Bij een nieuwe
  pagina of route ook daar toevoegen.
- **Lokaal testen:** `cd web && npm run dev:preview` (http://localhost:4321) en in de Studio de tab "Voorbeeld".
  Let op: `SANITY_STUDIO_PREVIEW_URL` in `studio/.env` geldt ook lokaal; tijdelijk uitcommentariëren om je lokale preview te zien.

## Vervolgstappen

### Fase 6: publicatieflow (build-only klaar)

Workflow `.github/workflows/live-site.yml` ("Live-site bouwen"): `npm ci` → `npm test` → `npm run build` in `web/`,
resultaat als artifact (7 dagen). Een lopende build wordt afgebroken als er een nieuwe binnenkomt.

| Trigger | Wanneer | Actief? |
|---|---|---|
| `repository_dispatch` (`sanity-publish`) | Na publiceren in Sanity (webhook) | Pas na merge naar `master` |
| `schedule` (`0 2 * * *`) | Elke nacht 02:00 UTC (03:00 winter / 04:00 zomer) | Pas na merge naar `master` |
| `workflow_dispatch` | Knop "Run workflow" in GitHub | Pas na merge naar `master` |
| `push` naar `astro-sanity` | Wijzigingen in `web/` of de workflow | Nu; weghalen na de merge |

**Sanity-webhook (aanmaken bij de livegang)** – sanity.io/manage → project `4tjgoeqr` → API → Webhooks → Create:
- URL: `https://api.github.com/repos/remcoj89/dorpshuisschermerhorn/dispatches`
- Dataset `production`; trigger on Create, Update, Delete; drafts **niet** aanvinken
- HTTP-methode POST; projection: `{"event_type": "sanity-publish"}`
- Headers: `Accept: application/vnd.github+json` en `Authorization: Bearer <GitHub-token>`
- GitHub-token: fine-grained, alleen deze repo, permissie *Contents: Read and write*

### Fase 7: afronding voor de klant
- Klant uitnodigen als *Editor* in Sanity
- Korte handleiding (teksten, afbeeldingen, mededelingen, publiceren, preview)

### Fase 8: livegang (naar Hostinger)
- Branch `astro-sanity` mergen naar `master`; daarna zijn de nachtelijke build, de knop en de webhook actief
- Deploystap naar Hostinger toevoegen aan de workflow (SSH/FTP, gegevens als GitHub-secrets); `.htaccess` voor de oude `.html`-redirects (QR-code Talentenkaart)
- Sanity-webhook aanmaken (zie fase 6)
- Oplossing voor de 60-dagenregel: de repo is openbaar, GitHub zet geplande workflows uit na 60 dagen zonder activiteit
- `push`-trigger voor `astro-sanity` uit de workflow halen
- `netlify.toml` zorgt dat Netlify vanuit `web/` bouwt; de previewsite blijft op Netlify
- Eventueel eigen domein voor de preview (bv. `preview.dorpshuisschermerhorn.nl`): dan CORS, `SANITY_STUDIO_PREVIEW_URL` en Studio-deploy bijwerken

## Aandachtspunten

- **Write-token intrekken** (sanity.io/manage → API → Tokens) zodra de content goed staat; alleen nodig voor (her)import.
- **Importscript draait niet meer:** `studio/migrations/import-static-site` leest het footer-deel van `web/src/content/site/nl.json`, dat is verwijderd (`14b2286`). Bij een herimport eerst het script aanpassen of het blok terugzetten; daarna ook `studio/migrations/fix-statuten-continuations` draaien.
- **`SANITY_BUILD_WITH_DRAFTS`** bestaat niet meer; concepten bekijk je via de conceptmodus (Presentation-tool).
- **Mededeling "Informatieavond"** heeft als eindtijd 18-12 09:53 (door Remco aangepast bij het testen) en staat daarom niet meer op de homepage.
- **npm** meldt audit-waarschuwingen en een niet-goedgekeurd install-script van `esbuild`; nog niet naar gekeken.
