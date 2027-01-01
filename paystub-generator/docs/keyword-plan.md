# Keyword plan: MyFreePayStub guides

MyFreePayStub is the **US paycheck and payroll** site. Every article stays inside that topic:
what lands on a pay stub, what comes out of a paycheck, and the payroll paperwork around it.
UK and general personal-finance topics belong to JoinCalc, not here.

## Evidence

- 8,092 Google autocomplete suggestions collected on 2026-12-07 from 954 paycheck, payroll
  and tax seed queries (suggestqueries.google.com). Autocomplete shows what people type, not
  how many. Confirm volumes in Google Keyword Planner and Search Console before re-ordering.
- Suggestion counts per cluster: withholding 503, overtime 445, bonus 442, W-4 421,
  direct deposit / paycheck timing 418, 401(k) 192, tax refund 183, commission 176,
  severance 168, proof of income 165, PTO 161, tips 140, pay periods 130, final paycheck 107,
  W-2 vs 1099 / W-9 72, employer payroll tax 67, NYC 39.

## Rules for every article

1. **Sources.** Every rule and figure comes from an official source (irs.gov, ssa.gov,
   dol.gov, a state revenue or labor department, taxfoundation.org for state brackets) or
   from our own engine (`src/utils/taxCalculator.js`, `src/utils/stateIncomeTax.js`).
   List the sources at the end of the article. If a fact cannot be sourced, leave it out.
2. **Original angle.** Each article needs something a reader cannot get from the IRS page:
   worked examples computed by the engine, a table across incomes or states, or a step
   through a real form. No rewording of an existing page.
3. **Format.** Data file in `src/content/articles/<slug>.js`, registered in
   `src/content/articles/index.js`. Fields: slug, category, published, modified, readMins,
   title (under 65 chars where possible, main query first), h1, description (150-160 chars,
   a concrete number), topic (tax | pay | stub | proof: its group on /guides), sources,
   tool, intro, sections, related.
4. **Style.** No FAQ blocks or FAQ schema. Vary section structure between articles. Avoid
   em dashes, filler openers and summary closers. Plain American English.
5. **Links.** Link to at least two of our tools or guides inline, and add a link to the new
   article from the most related existing page.
6. **Legal.** No advice phrased as a guarantee. The renderer adds the standard disclaimer.
   No claims about specific employers, products or people.
7. **Checks before pushing.** `npm run build` passes, `npx oxlint src` has no new errors,
   the page renders at `dist/guides/<slug>.html` with title, description and canonical,
   the sitemap lists it, and the body contains no em dashes.

## Queue (highest demand first)

Mark an item done with its publish date. Skip an item (note why) if no official source is
available for its core facts.

| # | Slug | Cluster and target queries | Status |
|---|------|---------------------------|--------|
| 1 | no-tax-on-overtime | no tax on overtime calculator / income limit / how to claim / is overtime taxed in 2026 | done 2026-12-08 |
| 2 | no-tax-on-tips | no tax on tips 2026 / income limit / which jobs qualify / code TP | done 2026-12-10 |
| 3 | w4-2026 | how to fill out W-4 2026 / W-4 step 4 / claim exempt / single vs married | done 2026-12-11 |
| 4 | bonus-tax-rate-2026 | bonus tax rate 2026 / why is my bonus taxed so high / 22% vs aggregate | done 2026-12-11 |
| 5 | why-is-federal-withholding-so-low | why is no federal tax withheld from my paycheck / federal withholding too low | done 2026-12-12 |
| 6 | pay-periods-2027 | how many pay periods in 2027 / biweekly pay periods 2027 / 3 paycheck months 2027 (moved to 2027: 2026 is ending) | done 2026-12-12 |
| 7 | direct-deposit-timing | when does direct deposit hit / paycheck not deposited / payday on a holiday | skipped 2026-12-13: no allowed official source for deposit timing (Fed/Nacha/state labor sites not accessible) |
| 8 | w2-vs-1099 | W-2 vs 1099 take-home / W-4 vs W-2 / W-2 vs W-9 | done 2026-12-13 |
| 9 | employer-payroll-taxes | how much does an employer pay in payroll taxes / employer FICA / FUTA | done 2026-12-13 |
| 10 | final-paycheck-rules | final paycheck by state / when is a final paycheck due (state labor departments) | skipped 2026-12-14: state labor department sites not reachable from the publishing environment |
| 11 | commission-tax | how is commission taxed / commission paycheck withholding | done 2026-12-14 |
| 12 | severance-pay-tax | how is severance taxed / severance withholding | done 2026-12-14 |
| 13 | 401k-paycheck | how much does 401(k) lower my paycheck / 2026 401(k) limit | done 2026-12-15 |
| 14 | pto-payout-tax | is PTO payout taxed / vacation payout withholding | done 2026-12-15 |
| 15 | senior-deduction-paycheck | new $6,000 senior deduction / working seniors and withholding | done 2026-12-16 |
| 16 | nyc-paycheck | NYC take-home pay / New York City income tax on a paycheck | skipped 2026-12-16: NYC tax not in the site engine and tax.ny.gov not reachable |
| 17 | proof-of-income-car-loan | pay stubs for a car loan / proof of income for a mortgage | skipped 2026-12-16: no allowed official source for lender income rules (CFPB/lender sites not accessible) |
| 18 | supplemental-wages | supplemental wages explained / flat 22% and 37% rates | done 2026-12-16 |
| 19 | tax-refund-from-paycheck | how big will my refund be / refund from W-2 withholding | done 2026-12-17 |
| 20 | additional-medicare-tax | additional Medicare tax 0.9% on a paycheck | done 2026-12-17 |
| 21 | social-security-wage-base | social security wage base 2026 / when do I stop paying social security tax (Pub. 15, IRS Topic 608) | done 2026-12-18 |
| 22 | biweekly-vs-semimonthly | biweekly vs semimonthly pay / 24 vs 26 paychecks (Pub. 15-T tables) | done 2026-12-18 |
| 23 | paycheck-changes-2027 | 2027 paycheck changes / new withholding tables (Pub. 15-T 2027) | done 2026-12-19 |
| 24 | hsa-paycheck | HSA contribution limits / HSA pre-tax payroll deduction (IRS Pub. 969, Rev. Proc.) | done 2026-12-19 |
| 25 | child-tax-credit-w4 | child tax credit on W-4 Step 3 / dependents and withholding | done 2026-12-20 |
| 26 | retirement-withholding-w4r | W-4R / withholding on 401(k) or IRA withdrawals (IRS Form W-4R) | done 2026-12-20 |
| 27 | dependent-care-fsa | dependent care FSA limit / payroll deduction (IRS Pub. 503, Pub. 15-B) | done 2026-12-21 |
| 28 | backup-withholding | backup withholding 24% (IRS Topic 307) | done 2026-12-21 |
| 29 | gross-up-net-to-gross | gross-up a bonus / net to gross pay (Pub. 15) | done 2026-12-22 |
| 30 | estimated-tax-side-gig | estimated tax for a side gig on top of a W-2 job (Form 1040-ES, Pub. 505) | done 2026-12-22 |
| 31 | two-jobs-w4 | two jobs withholding / W-4 Step 2 checkbox / multiple jobs worksheet (Form W-4 2026, Pub. 15-T) | done 2026-12-23 |
| 32 | two-earner-couple-w4 | married filing jointly both working W-4 / spouse withholding (Form W-4 2026, Pub. 505) | skipped 2026-12-23: already covered by the married-couple Step 2 comparison in w4-2026 |
| 33 | excess-social-security-two-employers | excess social security withheld from two jobs / refund on Form 1040 (Pub. 505) | skipped 2026-12-23: already covered in social-security-wage-base (two employers section) |
| 34 | group-term-life-imputed-income | imputed income on pay stub / group-term life over $50,000 (Pub. 15-B table) | done 2026-12-23 |
| 35 | taxable-fringe-benefits | are gift cards / cell phones / employer perks taxable on a paycheck (Pub. 15-B) | done 2026-12-24 |
| 36 | mileage-reimbursement-tax | is mileage reimbursement taxable / accountable plan / 2026 standard mileage rate (IRS notice, Pub. 15-B) | done 2026-12-24 |
| 37 | health-fsa-paycheck | health FSA limit 2026 / FSA payroll deduction (Rev. Proc. 2025-32, Pub. 15-B) | done 2026-12-25 |
| 38 | sick-pay-disability-tax | is short-term disability or sick pay taxed / third-party sick pay (Pub. 15-A) | done 2026-12-25 |
| 39 | w2-box-12-codes | W-2 box 12 codes explained (General Instructions for Forms W-2 and W-3) | done 2026-12-26 |
| 40 | nanny-tax-household-employee | nanny tax threshold / household employee payroll (Pub. 926) | done 2026-12-26 |
| 41 | w4-2027 | 2027 W-4 changes / new W-4 for 2027 (Form W-4 2027, Pub. 15-T 2027) | done 2026-12-27 |
| 42 | claim-exempt-w4-renewal | claim exempt on W-4 / exempt status expires February 15 (Form W-4, Pub. 505) | done 2026-12-27 |
| 43 | w2-deadline-corrections | when do W-2s come out / W-2 deadline January 31 / W-2c corrections (W-2 and W-3 instructions) | done 2026-12-30 |
| 44 | trump-account-employer-contribution | Trump account employer contribution / code TA (Pub. 15-A 2027, W-2 instructions) | done 2026-12-30 (Pub. 15-A 2027 moved the topic to Pub. 15-B; sourced from Notice 2025-68 and W-2 instructions) |
| 45 | commuter-benefits-paycheck | commuter benefits / transit and parking pre-tax limit 2026 (Pub. 15-B) | done 2026-12-31 |
| 46 | educational-assistance-5250 | employer tuition assistance $5,250 / student loan repayment benefit (Pub. 15-B) | done 2026-12-31 |
| 47 | adoption-assistance-paycheck | employer adoption assistance / W-2 code T (Pub. 15-B, W-2 instructions) | done 2027-01-01 |
| 48 | per-diem-travel-tax | per diem taxable or not / travel allowance on a paycheck (Pub. 15, Pub. 463) | |
| 49 | stock-option-withholding | nonqualified stock option withholding / W-2 code V (Pub. 15, Pub. 525) | |
| 50 | form-941-deadlines | Form 941 due dates / employer quarterly payroll return (Pub. 15) | |

## Cadence

One article a day was requested. JoinCalc's plan capped itself at two a week to keep every
article sourced and original; the daily schedule keeps the same bar and skips a day rather
than publish something thin.
