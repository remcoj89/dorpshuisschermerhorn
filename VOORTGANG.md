# Voortgang: Dorpshuis Schermerhorn naar Astro + Sanity

_Bijgewerkt: donderdag 17 december 2026. Verder op maandag 21 december 2026._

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
| Sanity-organisatie | "Remco Jonk" (later eventueel overdragen aan de stichting) |
| Contentmodel | Vaste velden per pagina (geen vrije page-builder) |
| Alleen-lezen | Alleen de Statuten (vergrendeld; alleen beheerders kunnen wijzigen, depubliceren of verwijderen) |
| Mededelingen | Aparte lijst die na de datum (of eindtijd) automatisch van de homepage verdwijnt |
| Hoofdmenu en formuliervragen | Blijven in code (vaste routes, gekoppeld aan de Google Sheet) |

## Gegevens

- **Branch:** `astro-sanity` (`master` en de huidige site op Netlify zijn niet aangeraakt)
- **Sanity-project:** `4tjgoeqr`, dataset `production` (public; concepten blijven afgeschermd)
- **Studio:** https://dorpshuis-schermerhorn.sanity.studio/
- **Mappen:** `web/` (Astro-site), `studio/` (Sanity Studio)
- **Tokens:** read-token in `web/.env`, write-token in `studio/.env` (beide genegeerd door git)
- **Studio deployen:** `cd studio && npx sanity deploy` (CLI moet ingelogd zijn: `npx sanity login`)
- **Types bijwerken na schema- of querywijziging:** `cd studio && npx sanity schema extract --force && npx sanity typegen generate`

## Gedaan

| Fase | Wat | Commit |
|---|---|---|
| 1 | Huidige site 1-op-1 naar Astro (`web/`), pixel-identiek gecontroleerd; oude `.html`-URL's (QR-code) sturen door via `web/public/_redirects` | `d9b9c37`, `be69534` |
| 2 | Sanity-project + Studio met schema's, menustructuur, Nederlandse interface, rechten (vergrendelde Statuten, singletons niet verwijderbaar) | `be6a8cc` |
| 3 | Alle content geïmporteerd als **concepten** (21 documenten, 3 afbeeldingen, PDF begroting); tekst van alle documenten teken voor teken gecontroleerd | `8f859f5` |
| 4 | Site haalt alle content uit Sanity; documenten krijgen automatisch een pagina (`[slug].astro`); mededelingen verlopen automatisch; Statuten-nummering gecorrigeerd (blokstijl "Vervolg van vorig lid" + lijsten met letters); Studio opnieuw gedeployd | `32dba70` |

Controle fase 4 (gebouwd uit de concepten): alle pagina's behalve de homepage over de volledige lengte
pixel-identiek, desktop en mobiel. Homepage: alleen het verlopen blok "Informatieavond" is weg.
Tests: website 27/27, Studio 24/24. Type-checks en schemavalidatie: 0 fouten.

## Nu: controle door Remco

Er is **nog niets gepubliceerd**. De live-build faalt bewust zolang de content niet gepubliceerd is.

Bekijken in de Studio (https://dorpshuis-schermerhorn.sanity.studio/):

- [ ] Menu: Pagina's, Documenten, Mededelingen, Bestuur, Teams, Instellingen
- [ ] Pagina's: Homepage, Over ons, Vrijwilligers, Talentenkaart, ANBI (teksten, knoppen, afbeeldingen met omschrijving)
- [ ] Documenten: Statuten (vergrendeld, 🔒), Beleidsplan, Brainstorm (callouts, tabellen), Privacyverklaring
- [ ] Statuten: de 7 vervolgteksten na een opsomming hebben stijl "Vervolg van vorig lid"
- [ ] Mededelingen: Informatieavond 19 november (verlopen, staat daarom niet meer op de homepage)
- [ ] Bestuur (3) en Teams (7, in de juiste volgorde)
- [ ] Instellingen: adressen, KvK, RSIN, e-mail, footerlinks

De site lokaal bekijken met de concepten:

```bash
cd web
SANITY_BUILD_WITH_DRAFTS=true npm run dev   # http://localhost:4321
```

Na akkoord: de 21 concepten in één keer publiceren (Claude doet dit op verzoek).

## Openstaande beslissingen

1. **Fase 5: met of zonder `@sanity/astro`?**
   - Met: installeert ook `sanity`, React en `styled-components` in `web/` (niet zichtbaar voor bezoekers; alleen de preview laadt React voor de overlays).
   - Zonder: koppeling zelf schrijven met alleen de kleinere visual-editing-packages.
2. **Footer-deel van `web/src/content/site/nl.json` weghalen?** Wordt niet meer gebruikt. De overige JSON-bestanden zijn de bron van het importscript en blijven nodig.

## Vervolgstappen

### Fase 5: preview/staging
- Keuze `@sanity/astro` (zie hierboven); `@sanity/preview-url-secret` installeren
- Draft-mode-routes (`/api/draft-mode/enable` en `/disable`) en `<VisualEditing />` in de layout
- `netlify.toml` (bouwen vanuit `web/`) en een tweede Netlify-site voor `preview.dorpshuisschermerhorn.nl` met `PREVIEW=true` en de read-token; preview niet indexeren (noindex)
- Presentation-tool in de Studio aanzetten, met document-naar-URL-koppeling (`resolve`)
- CORS in Sanity: preview-URL (met credentials)
- Testen: klikken op tekst opent het juiste veld, wijzigen ververst de preview, ook in Safari

### Fase 6: publicatieflow
- GitHub Actions-workflow: build + deploy van de live-site
- Sanity-webhook bij publiceren → GitHub Actions
- Nachtelijke build (cron), zodat verlopen mededelingen verdwijnen

### Fase 7: afronding voor de klant
- Klant uitnodigen als *Editor* in Sanity
- Korte handleiding (teksten, afbeeldingen, mededelingen, publiceren, preview)

### Fase 8: livegang
- Netlify-instellingen omzetten naar `web/`, redirects controleren (QR-code Talentenkaart)
- Branch `astro-sanity` mergen naar `master`
- Later: verhuizing live-site naar Hostinger (`.htaccess` voor redirects, deploy via GitHub Actions)

## Aandachtspunten

- **Write-token intrekken** (sanity.io/manage → API → Tokens) zodra de content goed staat; alleen nodig voor (her)import.
- **Herimport:** na `studio/migrations/import-static-site` ook `studio/migrations/fix-statuten-continuations` draaien (het importscript corrigeert de vervolgteksten niet zelf).
- **Lokaal ontwikkelen** werkt tot de publicatie alleen met `SANITY_BUILD_WITH_DRAFTS=true`. Zet dit nooit op Netlify.
