// Data-driven guides. One file per article; add new ones to this list.
// Each renders through components/blog/ArticlePage.jsx at /guides/<slug>.
// Rules for new articles: docs/keyword-plan.md.
import noTaxOnOvertime from './no-tax-on-overtime.js'
import noTaxOnTips from './no-tax-on-tips.js'
import w42026 from './w4-2026.js'
import bonusTaxRate2026 from './bonus-tax-rate-2026.js'
import lowWithholding from './why-is-federal-withholding-so-low.js'
import payPeriods2027 from './pay-periods-2027.js'
import w2vs1099 from './w2-vs-1099.js'
import employerPayrollTaxes from './employer-payroll-taxes.js'
import commissionTax from './commission-tax.js'
import severancePayTax from './severance-pay-tax.js'
import k401Paycheck from './401k-paycheck.js'
import ptoPayoutTax from './pto-payout-tax.js'
import seniorDeduction from './senior-deduction-paycheck.js'
import supplementalWages from './supplemental-wages.js'
import taxRefundFromPaycheck from './tax-refund-from-paycheck.js'
import additionalMedicareTax from './additional-medicare-tax.js'
import ssWageBase from './social-security-wage-base.js'
import biweeklyVsSemimonthly from './biweekly-vs-semimonthly.js'
import paycheckChanges2027 from './paycheck-changes-2027.js'
import hsaPaycheck from './hsa-paycheck.js'
import childTaxCreditW4 from './child-tax-credit-w4.js'
import retirementW4r from './retirement-withholding-w4r.js'
import dependentCareFsa from './dependent-care-fsa.js'
import backupWithholding from './backup-withholding.js'
import grossUp from './gross-up-net-to-gross.js'
import estimatedTaxSideGig from './estimated-tax-side-gig.js'
import twoJobsW4 from './two-jobs-w4.js'
import groupTermLife from './group-term-life-imputed-income.js'
import taxableFringe from './taxable-fringe-benefits.js'
import mileageTax from './mileage-reimbursement-tax.js'
import healthFsa from './health-fsa-paycheck.js'
import sickPay from './sick-pay-disability-tax.js'
import w2Box12 from './w2-box-12-codes.js'
import nannyTax from './nanny-tax-household-employee.js'
import w42027 from './w4-2027.js'
import claimExempt from './claim-exempt-w4-renewal.js'
import w2Deadline from './w2-deadline-corrections.js'
import trumpAccount from './trump-account-employer-contribution.js'
import commuter from './commuter-benefits-paycheck.js'
import eduAssist from './educational-assistance-5250.js'
import adoption from './adoption-assistance-paycheck.js'

export const ARTICLES = [
  noTaxOnOvertime,
  noTaxOnTips,
  w42026,
  bonusTaxRate2026,
  lowWithholding,
  payPeriods2027,
  w2vs1099,
  employerPayrollTaxes,
  commissionTax,
  severancePayTax,
  k401Paycheck,
  ptoPayoutTax,
  seniorDeduction,
  supplementalWages,
  taxRefundFromPaycheck,
  additionalMedicareTax,
  ssWageBase,
  biweeklyVsSemimonthly,
  paycheckChanges2027,
  hsaPaycheck,
  childTaxCreditW4,
  retirementW4r,
  dependentCareFsa,
  backupWithholding,
  grossUp,
  estimatedTaxSideGig,
  twoJobsW4,
  groupTermLife,
  taxableFringe,
  mileageTax,
  healthFsa,
  sickPay,
  w2Box12,
  nannyTax,
  w42027,
  claimExempt,
  w2Deadline,
  trumpAccount,
  commuter,
  eduAssist,
  adoption,
].sort((a, b) => b.published.localeCompare(a.published))

export const articleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug)
