# Test Plan — OrbiLab

## 1. Scope

**Tested:**
- OrbiLab website — multilingual eSIM catalog (RU, KZ, ES, EN)
- Four languages: Russian, Kazakh, Spanish, English
- Country catalog with search
- eSIM install pages in all four languages
- Airalo and Yesim affiliate links
- Header (desktop and mobile up to 600 px)
- Mascot

**Not tested:**
- Server-side part — the site has none (static HTML/CSS/JS only)

## 2. Test environment

- Browsers: Chrome, Firefox, Safari, Edge
- Devices: PC, phone
- Screen widths: up to 600 px and above
- Site under test: https://orbilab.segamania90.workers.dev

## 3. Test checklist

| ID | Area | Check | Expected result | Status |
|----|------|-------|-----------------|--------|
| L1 | Languages | Auto language selection by browser | Site opens in language matching browser language (RU, KZ, ES, EN; EN as fallback) | Passed |
| L2 | Languages | Language switching | Four language buttons present and clickable | Passed |
| L3 | Languages | Button order | Header language button order: EN, ES, KZ, RU | Passed |
| S1 | Search | Search without diacritics | Search works ignoring diacritics | Passed |
| S2 | Search | Search by English country name | Country found by English name | Passed (checked: "germany" on RU, "spain" on ES) |
| S3 | Search | Search by aliases | Search by usa, uk, burma, czechia finds the country | Passed |
| S4 | Search | Case | Search is case-insensitive | Passed |
| S5 | Search | Empty result | No matches shows empty result | Passed |
| S6 | Search | "turkey" alias | "turkey" finds nothing (expected by owner's decision) | Passed (failed on first run, fixed in fd6cfc1, re-tested) |
| C1 | Catalog | Countries displayed | All partner countries listed | Passed |
| C2 | Catalog | Country names language | Names shown in the selected language | Passed for EN, ES, RU; KZ pending native speaker review |
| C3 | Catalog | Türkiye | Türkiye shown in the English version | Passed |
| Lk1 | Links | Airalo and Yesim links open | Links open in a new tab | Passed (Yesim returned a one-time 403 from its own server on the first click, opened fine on retry) |
| Lk2 | Links | rel="sponsored" | Links have rel="sponsored" | Passed |
| Lk3 | Links | Stub links | Links lead to common pages (stubs until Travelpayouts) | Passed |
| IP1 | Install pages | Open on all 4 languages | Install pages open for RU, KZ, ES, EN | Passed |
| IP2 | Install pages | Header | Header present on install pages | Passed |
| Lay1 | Layout | Desktop header | Header displays correctly on desktop | Passed |
| Lay2 | Layout | Mobile header (up to 600 px) | Logo centered, four language buttons in 4 equal columns full width | Passed (emulated 375 px, iPhone SE: main page and install page on EN; install page on ES; KZ and RU install pages not checked at this width) |
| Lay3 | Layout | Pinned search | Search field pinned in header | Passed |
| Lay4 | Layout | Mascot | Mascot present, draggable, figure-8 flight | Passed (flies, draggable, stops when released and resumes flying) |
| A1 | Accessibility | Tab order | Tab order follows visual order (known issue: currently RU, ES, EN, KZ, see BUGS.md) | Passed with known issue (language buttons, see bug 13) |
| A2 | Accessibility | aria-label | Links have aria-label | Passed (checked on one country only: Afghanistan) |
| E1 | Error handling | data.json load error | Error message shown if data.json fails to load | Passed |

## Test run log

20.12.2026, Chrome desktop, published site (EN, ES, KZ, RU versions), plus local server for the search fix. Rows not marked Passed were not run. Also checked in Chrome device emulation (iPhone SE, 375 px).

20.12.2026, Chrome desktop, published site. L1 (auto language selection) checked by changing the browser language order: kk first → /kk/; fr, es, en-US → /es/ (unsupported French is skipped, the first supported language is used); ru → /ru/; en → /en/ (ru and en reported by the owner). Not run: a language list with none of ru, kk, es, en (expected fallback /en/); planned for an automated test.

20.12.2026, Chrome desktop, published site. C1 (countries displayed): data.json contains 224 unique country codes (no duplicates, no missing Kazakh names, no aliases pointing to missing codes). The console command document.querySelectorAll('#list li').length returned 224 on /en/, /es/, /kk/ and /ru/. Only the number of rows was verified, not the correctness of every country name.

20.12.2026, Chrome desktop, published site. A1 (Tab order): after the page loads, Tab goes first to the language buttons, then the search field, then the "How to install an eSIM" link, then the Airalo and Yesim links of each country in order. The first language button focused is RU and the last is KZ, while the visual order is EN, ES, KZ, RU (the HTML order is RU, ES, EN, KZ), so focus order does not match visual order for the language buttons (bug 13, low priority). A visible focus outline was confirmed on the Airalo links; other elements were not recorded. E1 (data.json load error): the request to data.json was blocked in Chrome DevTools; on all four language versions the page stayed intact and showed a translated error message instead of the list: "Failed to load countries." (EN), "Error al cargar países." (ES), "Елдер жүктелмеді." (KK), "Не удалось загрузить страны." (RU). The Kazakh message still needs native speaker review.

## Observations

Language switching: the list of countries shifts slightly because country names are sorted per language and scroll position is preserved in pixels. Accepted by owner as normal behavior, not a bug.
- Mascot tooltip ("Drag me!") appears intermittently, apparently not on every page load; owner decided not to investigate.
- On narrow screens the mascot can partly leave the viewport at the edge during its flight path (seen on ES install page at 375 px); low priority, not investigated.
- The chosen language is not remembered: opening the root / again triggers browser-language auto-selection and can override a manual language choice. By design, low priority, not a bug.
- Country names for RU, ES and EN are generated in the browser (Intl.DisplayNames), only KK names are stored in data.json, so names may differ slightly between browsers. To be checked in Firefox, Safari and Edge (see bug 9 in BUGS.md).

## 4. Known issues

Known issues and fixes are tracked in [BUGS.md](./BUGS.md).
