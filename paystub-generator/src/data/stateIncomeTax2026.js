// 2026 state individual income tax: brackets, standard deductions, personal
// exemptions and credits for single and married-filing-jointly filers.
//
// Source: Tax Foundation, "State Individual Income Tax Rates and Brackets,
// 2026" (rates as of January 1, 2026; deductions and exemptions as of
// February 11, 2026), compiled from state statutes, forms and instructions.
// Transcribed by script from the published table; do not hand-edit numbers
// without a source. Where the source notes that a state's 2026 inflation
// adjustment was not yet published, it shows the 2025 amount, and so do we.
//
// brackets: [threshold, rate] pairs applied progressively to state taxable
//   income (a [0, 0] row is a zero-rate band).
// std / exemption: subtracted from income before the brackets.
// stdCredit / credit: subtracted from the computed tax instead.
//
// Rules the table only describes in footnotes (phase-outs, Alabama's federal
// tax deduction, Arkansas's low-income table, Connecticut's recapture, etc.)
// are implemented in utils/stateIncomeTax.js. Washington taxes capital gains
// only, so it has no wage brackets here. NJ's 5.525% band is shown rounded to
// 5.53% in the source; the statutory rate is used.
export const STATE_INCOME_TAX_SOURCE = {
  name: 'Tax Foundation, State Individual Income Tax Rates and Brackets, 2026',
  url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
  asOf: '2026-01-01',
}

export const STATE_INCOME_TAX = {
  AK: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
  AL: {
    single: { brackets: [[0, 0.02], [500, 0.04], [3000, 0.05]], std: 3000, exemption: 1500 },
    married: { brackets: [[0, 0.02], [1000, 0.04], [6000, 0.05]], std: 8500, exemption: 3000 },
  },
  AR: {
    single: { brackets: [[0, 0.02], [4600, 0.039]], std: 2470, credit: 29 },
    married: { brackets: [[0, 0.02], [4600, 0.039]], std: 4940, credit: 58 },
  },
  AZ: {
    single: { brackets: [[0, 0.025]], std: 8350 },
    married: { brackets: [[0, 0.025]], std: 16700 },
  },
  CA: {
    single: { brackets: [[0, 0.01], [11079, 0.02], [26264, 0.04], [41452, 0.06], [57542, 0.08], [72724, 0.093], [371479, 0.103], [445771, 0.113], [742953, 0.123], [1000000, 0.133]], std: 5540, credit: 153 },
    married: { brackets: [[0, 0.01], [22158, 0.02], [52528, 0.04], [82904, 0.06], [115084, 0.08], [145448, 0.093], [742958, 0.103], [891542, 0.113], [1000000, 0.123], [1485906, 0.133]], std: 11080, credit: 306 },
  },
  CO: {
    single: { brackets: [[0, 0.044]], std: 16100 },
    married: { brackets: [[0, 0.044]], std: 32200 },
  },
  CT: {
    single: { brackets: [[0, 0.02], [10000, 0.045], [50000, 0.055], [100000, 0.06], [200000, 0.065], [250000, 0.069], [500000, 0.0699]], exemption: 15000 },
    married: { brackets: [[0, 0.02], [20000, 0.045], [100000, 0.055], [200000, 0.06], [400000, 0.065], [500000, 0.069], [1000000, 0.0699]], exemption: 24000 },
  },
  DC: {
    single: { brackets: [[0, 0.04], [10000, 0.06], [40000, 0.065], [60000, 0.085], [250000, 0.0925], [500000, 0.0975], [1000000, 0.1075]], std: 16100 },
    married: { brackets: [[0, 0.04], [10000, 0.06], [40000, 0.065], [60000, 0.085], [250000, 0.0925], [500000, 0.0975], [1000000, 0.1075]], std: 32200 },
  },
  DE: {
    single: { brackets: [[0, 0], [2000, 0.022], [5000, 0.039], [10000, 0.048], [20000, 0.052], [25000, 0.0555], [60000, 0.066]], std: 3250, credit: 110 },
    married: { brackets: [[0, 0], [2000, 0.022], [5000, 0.039], [10000, 0.048], [20000, 0.052], [25000, 0.0555], [60000, 0.066]], std: 6500, credit: 220 },
  },
  FL: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
  GA: {
    single: { brackets: [[0, 0.0519]], std: 12000 },
    married: { brackets: [[0, 0.0519]], std: 24000 },
  },
  HI: {
    single: { brackets: [[0, 0.014], [9600, 0.032], [14400, 0.055], [19200, 0.064], [24000, 0.068], [36000, 0.072], [48000, 0.076], [125000, 0.079], [175000, 0.0825], [225000, 0.09], [275000, 0.1], [325000, 0.11]], std: 4400, exemption: 1144 },
    married: { brackets: [[0, 0.014], [19200, 0.032], [28800, 0.055], [38400, 0.064], [48000, 0.068], [72000, 0.072], [96000, 0.076], [250000, 0.079], [350000, 0.0825], [450000, 0.09], [550000, 0.1], [650000, 0.11]], std: 8800, exemption: 2288 },
  },
  IA: {
    single: { brackets: [[0, 0.038]], std: 16100, credit: 40 },
    married: { brackets: [[0, 0.038]], std: 32200, credit: 80 },
  },
  ID: {
    single: { brackets: [[0, 0], [4811, 0.053]], std: 16100 },
    married: { brackets: [[0, 0], [9622, 0.053]], std: 32200 },
  },
  IL: {
    single: { brackets: [[0, 0.0495]], exemption: 2925 },
    married: { brackets: [[0, 0.0495]], exemption: 5850 },
  },
  IN: {
    single: { brackets: [[0, 0.0295]], exemption: 1000 },
    married: { brackets: [[0, 0.0295]], exemption: 2000 },
  },
  KS: {
    single: { brackets: [[0, 0.052], [23000, 0.0558]], std: 3605, exemption: 9160 },
    married: { brackets: [[0, 0.052], [46000, 0.0558]], std: 8240, exemption: 18320 },
  },
  KY: {
    single: { brackets: [[0, 0.035]], std: 3360 },
    married: { brackets: [[0, 0.035]], std: 3360 },
  },
  LA: {
    single: { brackets: [[0, 0.03]], std: 12875 },
    married: { brackets: [[0, 0.03]], std: 25750 },
  },
  MA: {
    single: { brackets: [[0, 0.05], [1083150, 0.09]], exemption: 4400 },
    married: { brackets: [[0, 0.05], [1083150, 0.09]], exemption: 8800 },
  },
  MD: {
    single: { brackets: [[0, 0.02], [1000, 0.03], [2000, 0.04], [3000, 0.0475], [100000, 0.05], [125000, 0.0525], [150000, 0.055], [250000, 0.0575], [500000, 0.0625], [1000000, 0.065]], std: 3350, exemption: 3200 },
    married: { brackets: [[0, 0.02], [1000, 0.03], [2000, 0.04], [3000, 0.0475], [150000, 0.05], [175000, 0.0525], [225000, 0.055], [300000, 0.0575], [600000, 0.0625], [1200000, 0.065]], std: 6700, exemption: 6400 },
  },
  ME: {
    single: { brackets: [[0, 0.058], [27399, 0.0675], [64849, 0.0715]], std: 8350, exemption: 5300 },
    married: { brackets: [[0, 0.058], [54849, 0.0675], [129749, 0.0715]], std: 16700, exemption: 10600 },
  },
  MI: {
    single: { brackets: [[0, 0.0425]], exemption: 5900 },
    married: { brackets: [[0, 0.0425]], exemption: 11800 },
  },
  MN: {
    single: { brackets: [[0, 0.0535], [33310, 0.068], [109430, 0.0785], [203150, 0.0985]], std: 15300 },
    married: { brackets: [[0, 0.0535], [48700, 0.068], [193480, 0.0785], [337930, 0.0985]], std: 30600 },
  },
  MO: {
    single: { brackets: [[0, 0], [1348, 0.02], [2696, 0.025], [4044, 0.03], [5392, 0.035], [6740, 0.04], [8088, 0.045], [9436, 0.047]], std: 16100 },
    married: { brackets: [[0, 0], [1348, 0.02], [2696, 0.025], [4044, 0.03], [5392, 0.035], [6740, 0.04], [8088, 0.045], [9436, 0.047]], std: 32200 },
  },
  MS: {
    single: { brackets: [[0, 0], [10000, 0.04]], std: 2300, exemption: 6000 },
    married: { brackets: [[0, 0], [10000, 0.04]], std: 4600, exemption: 12000 },
  },
  MT: {
    single: { brackets: [[0, 0.047], [47500, 0.0565]], std: 16100 },
    married: { brackets: [[0, 0.047], [95000, 0.0565]], std: 32200 },
  },
  NC: {
    single: { brackets: [[0, 0.0399]], std: 12750 },
    married: { brackets: [[0, 0.0399]], std: 25500 },
  },
  ND: {
    single: { brackets: [[0, 0], [48475, 0.0195], [244825, 0.025]], std: 16100 },
    married: { brackets: [[0, 0], [80975, 0.0195], [298075, 0.025]], std: 32200 },
  },
  NE: {
    single: { brackets: [[0, 0.0246], [4130, 0.0351], [24760, 0.0455]], std: 8850, credit: 176 },
    married: { brackets: [[0, 0.0246], [8250, 0.0351], [49530, 0.0455]], std: 17700, credit: 352 },
  },
  NH: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
  NJ: {
    single: { brackets: [[0, 0.014], [20000, 0.0175], [35000, 0.035], [40000, 0.05525], [75000, 0.0637], [500000, 0.0897], [1000000, 0.1075]], exemption: 1000 },
    married: { brackets: [[0, 0.014], [20000, 0.0175], [50000, 0.0245], [70000, 0.035], [80000, 0.05525], [150000, 0.0637], [500000, 0.0897], [1000000, 0.1075]], exemption: 2000 },
  },
  NM: {
    single: { brackets: [[0, 0.015], [5500, 0.032], [16500, 0.043], [33500, 0.047], [66500, 0.049], [210000, 0.059]], std: 16100 },
    married: { brackets: [[0, 0.015], [8000, 0.032], [25000, 0.043], [50000, 0.047], [100000, 0.049], [315000, 0.059]], std: 32200 },
  },
  NV: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
  NY: {
    single: { brackets: [[0, 0.039], [8500, 0.044], [11700, 0.0515], [13900, 0.054], [80650, 0.059], [215400, 0.0685], [1077550, 0.0965], [5000000, 0.103], [25000000, 0.109]], std: 8000 },
    married: { brackets: [[0, 0.039], [17150, 0.044], [23600, 0.0515], [27900, 0.054], [161550, 0.059], [323200, 0.0685], [2155350, 0.0965], [5000000, 0.103], [25000000, 0.109]], std: 16050 },
  },
  OH: {
    single: { brackets: [[0, 0], [26050, 0.0275]], exemption: 2400 },
    married: { brackets: [[0, 0], [26050, 0.0275]], exemption: 4800 },
  },
  OK: {
    single: { brackets: [[0, 0], [3750, 0.025], [4900, 0.035], [7200, 0.045]], std: 6350, exemption: 1000 },
    married: { brackets: [[0, 0], [7500, 0.025], [9800, 0.035], [14400, 0.045]], std: 12700, exemption: 2000 },
  },
  OR: {
    single: { brackets: [[0, 0.0475], [4550, 0.0675], [11400, 0.0875], [125000, 0.099]], std: 2910, credit: 256 },
    married: { brackets: [[0, 0.0475], [9100, 0.0675], [22800, 0.0875], [250000, 0.099]], std: 5820, credit: 512 },
  },
  PA: {
    single: { brackets: [[0, 0.0307]] },
    married: { brackets: [[0, 0.0307]] },
  },
  RI: {
    single: { brackets: [[0, 0.0375], [82050, 0.0475], [186450, 0.0599]], std: 11200, exemption: 5250 },
    married: { brackets: [[0, 0.0375], [82050, 0.0475], [186450, 0.0599]], std: 22400, exemption: 10500 },
  },
  SC: {
    single: { brackets: [[0, 0.0], [3640, 0.03], [18230, 0.06]], std: 8350 },
    married: { brackets: [[0, 0.0], [3640, 0.03], [18230, 0.06]], std: 16700 },
  },
  SD: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
  TN: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
  TX: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
  UT: {
    single: { brackets: [[0, 0.045]], stdCredit: 966 },
    married: { brackets: [[0, 0.045]], stdCredit: 1932 },
  },
  VA: {
    single: { brackets: [[0, 0.02], [3000, 0.03], [5000, 0.05], [17000, 0.0575]], std: 8750, exemption: 930 },
    married: { brackets: [[0, 0.02], [3000, 0.03], [5000, 0.05], [17000, 0.0575]], std: 17500, exemption: 1860 },
  },
  VT: {
    single: { brackets: [[0, 0.0335], [49400, 0.066], [119700, 0.076], [249700, 0.0875]], std: 7650, exemption: 5300 },
    married: { brackets: [[0, 0.0335], [82500, 0.066], [199450, 0.076], [304000, 0.0875]], std: 15300, exemption: 10600 },
  },
  WA: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
  WI: {
    single: { brackets: [[0, 0.035], [15110, 0.044], [51950, 0.053], [332720, 0.0765]], std: 13960, exemption: 700 },
    married: { brackets: [[0, 0.035], [20150, 0.044], [69260, 0.053], [443630, 0.0765]], std: 25840, exemption: 1400 },
  },
  WV: {
    single: { brackets: [[0, 0.0222], [10000, 0.0296], [25000, 0.0333], [40000, 0.0444], [60000, 0.0482]], exemption: 2000 },
    married: { brackets: [[0, 0.0222], [10000, 0.0296], [25000, 0.0333], [40000, 0.0444], [60000, 0.0482]], exemption: 4000 },
  },
  WY: {
    single: { brackets: [] },
    married: { brackets: [] },
  },
}
