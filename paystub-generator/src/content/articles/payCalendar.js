// Payday counts for a calendar year. Pure date arithmetic in UTC so results
// do not shift with the reader's time zone.
const DAY = 864e5
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function run(year, firstDay, step) {
  const dates = []
  for (let t = Date.UTC(year, 0, firstDay); new Date(t).getUTCFullYear() === year; t += step * DAY) dates.push(new Date(t))
  const perMonth = Array(12).fill(0)
  dates.forEach((d) => { perMonth[d.getUTCMonth()] += 1 })
  return { dates, perMonth }
}

const fmt = (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`

// Every biweekly cycle whose first payday is a weekday in the first 14 days of January.
export function biweeklyCycles(year) {
  const out = []
  for (let day = 1; day <= 14; day++) {
    const first = new Date(Date.UTC(year, 0, day))
    const wd = first.getUTCDay()
    if (wd === 0 || wd === 6) continue
    const { dates, perMonth } = run(year, day, 14)
    out.push({
      weekday: WEEKDAYS[wd],
      first: fmt(first),
      count: dates.length,
      threeMonths: perMonth.map((c, i) => (c === 3 ? MONTHS[i] : null)).filter(Boolean),
    })
  }
  return out.sort((a, b) => WEEKDAYS.indexOf(a.weekday) - WEEKDAYS.indexOf(b.weekday) || a.first.localeCompare(b.first, 'en', { numeric: true }))
}

// Weekly paydays on each weekday: total and the months with five.
export function weeklyByWeekday(year) {
  return [1, 2, 3, 4, 5].map((wd) => {
    let day = 1
    while (new Date(Date.UTC(year, 0, day)).getUTCDay() !== wd) day++
    const { dates, perMonth } = run(year, day, 7)
    return { weekday: WEEKDAYS[wd], count: dates.length, fiveMonths: perMonth.map((c, i) => (c === 5 ? MONTHS[i] : null)).filter(Boolean) }
  })
}
