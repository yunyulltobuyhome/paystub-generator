// Household employer taxes for 2027 (IRS Pub. 926, 2027): Social Security 6.2% and
// Medicare 1.45% each for employee and employer once cash wages to one household
// employee reach $3,100 in the year; FUTA 6.0% on the first $7,000 per employee
// once total cash wages reach $1,000 in any quarter, with up to a 5.4% credit for
// state unemployment contributions (net 0.6%). State taxes not included.
export const THRESHOLD = 3100
export const FUTA_BASE = 7000
export const FUTA_GROSS = 0.06
export const FUTA_NET = 0.006
const SS = 0.062
const MED = 0.0145

export function year(wages, { payEmployeeShare = false } = {}) {
  const ficaApplies = wages >= THRESHOLD
  const employeeShare = ficaApplies ? wages * (SS + MED) : 0
  const employerShare = employeeShare
  const futaApplies = wages / 4 >= 1000 // even pay across the year
  const futa = futaApplies ? Math.min(wages, FUTA_BASE) * FUTA_NET : 0
  const futaNoCredit = futaApplies ? Math.min(wages, FUTA_BASE) * FUTA_GROSS : 0
  const cost = wages + employerShare + futa + (payEmployeeShare ? employeeShare : 0)
  const takeHome = wages - (payEmployeeShare ? 0 : employeeShare)
  return { wages, ficaApplies, futaApplies, employeeShare, employerShare, futa, futaNoCredit, cost, takeHome, weekly: wages / 52 }
}

// Weekly pay amounts, 52 weeks, paid evenly across the four quarters.
export const ROWS = [3000, 15600, 26000, 36400].map((w) => year(w))
export const ROWS_PAID = [15600, 26000, 36400].map((w) => year(w, { payEmployeeShare: true }))
