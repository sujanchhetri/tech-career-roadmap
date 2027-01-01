# Visa page check: 2027-01-01

**3 changed** · 5 unchanged · 6 couldn't check

## Pages that changed

Review each one and update `src/data/countries.ts` if the change affects what the site says. Many changes are just wording or layout.

### Netherlands: income requirements (highly skilled migrant)
https://ind.nl/en/required-amounts-income-requirements

**Added or reworded (98 lines):**
> These required amounts are valid from 1 January 2027 up to and including 30 June 2027.
> €2.385,00
> €2.575,80
> These required amounts are valid from 1 January 2027 up to and including 30 June 2027.
> €2.385,00
> €2.575,80
> €2.385,00
> €2.575,80
> €1.669,50
> €1.803,06
> Study amounts 2027
> These amounts are valid from 1 January 2027 up to and including 31 December 2027.
> …and 86 more lines

**Removed (104 lines):**
> These required amounts are valid from 1 July 2026 up to and including 31 December 2026.
> €2.337,00
> €2.523,96
> These required amounts are valid from 1 July 2026 up to and including 31 December 2026.
> €2.337,00
> €2.523,96
> €2.337,00
> €2.523,96
> €1.635,90
> €1.766,77
> Study amounts 2026
> These amounts are valid from 1 January 2026 up to and including 31 December 2026.
> …and 92 more lines

Full diff: see the commit that updated `visa-watch/snapshots/nl-income.txt`.

### UAE: Golden Visa
https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa

**Added or reworded (3 lines):**
> Golden residency - General Directorate for Identity and Foreigners Affairs - Dubai
> 30 Dec 2026
> Blue visa (Environmental experts)

**Removed (2 lines):**
> 28 Jul 2026
> Blue visa

Full diff: see the commit that updated `visa-watch/snapshots/ae-golden.txt`.

### Japan: Immigration Services Agency (English)
https://www.isa.go.jp/en/

**Added or reworded (7 lines):**
> マイナポータルのシステム停止及びメンテナンスに伴う影響について
> 2026年12月23日
> 【大阪出入国在留管理局】官庁公開フェスティバル２０２７の開催について
> 2026年12月23日
> 第６回東京イミグレーション・フォーラムが開催されました。
> 2026年12月21日
> 2026-2027年末年始における開閉庁日案内

**Removed (5 lines):**
> 2026年12月16日
> 【仙台出入国在留管理局】令和８年度東北OPENゼミ開催のお知らせ
> 2026年12月15日
> 「分野別運用方針の一部変更」を閣議決定しました。
> 2026年12月15日

Full diff: see the commit that updated `visa-watch/snapshots/jp-isa.txt`.

## Couldn't check

The site may block automated visitors, or the page may have moved. Check these by hand, or update the URL in `visa-watch/pages.json`.

- **Australia: Skills in Demand visa (482)**: HTTP 404. https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-482
- **Australia: Skilled Independent visa (189)**: Page returned almost no text (possibly blocked or rendered by JavaScript). https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189
- **Germany: EU Blue Card**: Page returned almost no text (possibly blocked or rendered by JavaScript). https://www.make-it-in-germany.com/en/visa-residence/types/eu-blue-card
- **Germany: Opportunity Card**: Page returned almost no text (possibly blocked or rendered by JavaScript). https://www.make-it-in-germany.com/en/visa-residence/types/job-search-opportunity-card
- **Ireland: Critical Skills Employment Permit**: Page returned almost no text (possibly blocked or rendered by JavaScript). https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/
- **Singapore: Employment Pass eligibility**: Page returned almost no text (possibly blocked or rendered by JavaScript). https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility

---
After reviewing, update `COUNTRIES_UPDATED` in `src/data/countries.ts` and close this issue.
