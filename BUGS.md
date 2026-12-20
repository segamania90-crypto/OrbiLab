# BUGS.md

| Issue found | Steps | Expected | Actual | Status |
|-----------|------|-----------|------------|--------|
| In Kazakh footer: «Біздің сілтеме арқылы» and «Сіз үшін баға өзгермейді» | Open /kk/ | «Біздің сілтеме арқылы сатып алсаңыз, сатушыдан комиссия аламыз, бірақ сіз үшін баға өзгермейді.» | Old variants were present | Fixed in code |
| Kazakh texts: verify with a native speaker before publication | — | — | — | Open |
| Airalo and Yesim links are the same for all countries (placeholders until Travelpayouts) | Open any page, hover over links | Unique links with country parameters | All countries lead to common pages | Open |
| hreflang not added: requires full domain address, no domain yet | — | — | — | Deferred |
| Türkiye name in English version depended on browser (Intl.DisplayNames) | Open /en/, search for Turkey | Single name Türkiye | Browser returned Turkey or Türkiye | Fixed (explicit override in data.json) |
| Search for «turkey» did not find the country | Enter turkey in search in any language | Country is found | Nothing is found | Closed by owner's decision, not a bug (site uses official name Türkiye, alias for «turkey» not added intentionally) |
| Language buttons on install pages stretched in a column after header fix | Open /en/install/ | Buttons in one row | Buttons in a column full width | Fixed |
| Mascot flew off screen after positioning change | Drag mascot, reload page | Mascot in corner | Mascot flew off screen | Fixed |
| Language button order in HTML on main pages (RU, ES, EN, KZ) does not match visual (EN, ES, KZ, RU), this affects Tab and screen reader | Open /en/, press Tab | Tab order matches visual | Tab goes RU→ES→EN→KZ | Open, low priority |
| Header on mobile (up to 600 px) shifted left | Open any main page (ru, kk, es, en) at width up to 600 px | Header centered, edges match search field and country list | Logo and language buttons pressed to left, empty space on right, edges do not match search field and country list | Fixed (media query in style.css: language buttons in 4 equal columns, logo centered), commit 11ddd6d, low priority |
| Search for "turkey" found Türkiye, contradicting the owner's decision that "turkey" must find nothing | Open /en/, type "turkey" in search | Nothing found | Türkiye was shown | Fixed in fd6cfc1. Root cause: data.json contained an alias "TR":"turkey", and the search also used the browser's English region name ("Turkey") from Intl.DisplayNames. Alias removed; the English name now comes from the override table in data.json. Re-tested on the published site. Note: this supersedes the earlier "Closed by owner's decision" row, which wrongly assumed the alias did not exist. |
