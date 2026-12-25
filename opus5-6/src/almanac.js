// The garden knows a few old holidays and mentions them if you visit on the day.
const beijing = (d, o) => new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', ...o }).format(d);

// Meeus' mean December solstice, good to well under an hour for this century
function solstice(year) { const y = (year - 2000) / 1000; const jd = 2451900.05952 + 365242.74049 * y - 0.06223 * y * y - 0.00823 * y * y * y; return new Date((jd - 2440587.5) * 864e5); }

// Browsers can miss New Year by a day when the new moon falls near midnight, as in 2027, so it is written down
const NEW_YEAR = ['2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03', '2031-01-23', '2032-02-11', '2033-01-31', '2034-02-19', '2035-02-08'].map((d) => new Date(d + 'T04:00:00Z'));

export function today(now = new Date()) {
  try {
    const day = { year: 'numeric', month: 'numeric', day: 'numeric' }, year = Number(beijing(now, { year: 'numeric' }));
    if (beijing(now, day) === beijing(solstice(year), day)) return { name: 'Today is Dongzhi, the winter solstice', text: 'The longest night of the year, a night for lanterns and sweet dumplings. The garden can put on its snow for it.', season: 'winter', hour: 18.4, label: 'Let it snow' };
    const lunar = new Intl.DateTimeFormat('en-u-ca-chinese', { timeZone: 'Asia/Shanghai', month: 'numeric', day: 'numeric' }).formatToParts(now), m = lunar.find((p) => p.type === 'month').value, d = Number(lunar.find((p) => p.type === 'day').value);
    const noon = Date.parse(beijing(now, day) + ' 04:00:00 UTC'), since = NEW_YEAR.map((n) => Math.round((noon - n) / 864e5));
    if (since.includes(0)) return { name: 'Happy Lunar New Year', text: 'The whole garden has been waiting to light something.', festival: true, label: 'Light the lanterns' };
    if (since.includes(14)) return { name: 'Today is the Lantern Festival', text: 'The first full moon of the lunar year.', festival: true, label: 'Light the lanterns' };
    if (m === '8' && d === 15) return { name: 'Today is Mid-Autumn', text: 'The moon is at its roundest, and so are the mooncakes.', season: 'autumn', hour: 21, label: 'See the moon' };
  } catch { /* a browser without the lunar calendar simply says nothing */ }
  return null;
}
