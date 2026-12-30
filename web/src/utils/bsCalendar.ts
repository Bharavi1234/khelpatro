import NepaliDate from 'nepali-date-converter';
import type { BSDateInfo, Language } from '../data/types';

export const BS_MONTHS_NE = [
  'बैशाख',
  'जेठ',
  'असार',
  'साउन',
  'भदौ',
  'असोज',
  'कार्तिक',
  'मंसिर',
  'पुष',
  'माघ',
  'फागुन',
  'चैत',
] as const;

export const BS_MONTHS_EN = [
  'Baishakh',
  'Jestha',
  'Ashadh',
  'Shrawan',
  'Bhadra',
  'Ashwin',
  'Kartik',
  'Mangsir',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
] as const;

export const AD_MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const WEEKDAYS_NE_FULL = [
  'आइतबार',
  'सोमबार',
  'मंगलबार',
  'बुधबार',
  'बिहीबार',
  'शुक्रबार',
  'शनिबार',
] as const;

export const WEEKDAYS_NE_SHORT = [
  'आइत',
  'सोम',
  'मंगल',
  'बुध',
  'बिही',
  'शुक्र',
  'शनि',
] as const;

export const WEEKDAYS_EN_FULL = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const WEEKDAYS_EN_SHORT = [
  'Sun',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
] as const;

const NEPALI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toNepaliDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)]);
}

export function formatNumber(input: number | string, lang: Language): string {
  return lang === 'ne' ? toNepaliDigits(input) : String(input);
}

export function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function toIsoDateString(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function fromIsoDateString(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

export function formatBsKey(year: number, month0: number, day: number): string {
  return `${year}-${pad2(month0 + 1)}-${pad2(day)}`;
}

export function parseBsKey(bsDateStr: string): { year: number; month: number; day: number } {
  const [y, m, d] = bsDateStr.split('-').map(Number);
  return { year: y, month: m - 1, day: d };
}

/**
 * Returns today's Gregorian Date anchored to Nepal Standard Time (UTC+05:45)
 * at local noon to prevent timezone/DST rollover issues.
 */
export function getNepalTodayDate(): Date {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kathmandu',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const year = Number(parts.find((p) => p.type === 'year')?.value ?? now.getFullYear());
  const month = Number(parts.find((p) => p.type === 'month')?.value ?? now.getMonth() + 1);
  const day = Number(parts.find((p) => p.type === 'day')?.value ?? now.getDate());
  return new Date(year, month - 1, day, 12, 0, 0);
}

export function adToBs(date: Date): BSDateInfo {
  const safe = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  const nd = new NepaliDate(safe);
  const year = nd.getYear();
  const month = nd.getMonth();
  const day = nd.getDate();
  const weekDay = nd.getDay();

  return {
    year,
    month,
    day,
    weekDay,
    isoDate: toIsoDateString(safe),
    bsDateStr: formatBsKey(year, month, day),
    gregorian: safe,
  };
}

export function isoToBs(isoDate: string): BSDateInfo {
  return adToBs(fromIsoDateString(isoDate));
}

export function bsToAd(year: number, month0: number, day: number): Date {
  const nd = new NepaliDate(year, month0, day);
  const js = nd.toJsDate();
  return new Date(js.getFullYear(), js.getMonth(), js.getDate(), 12, 0, 0);
}

export function getTodayBs(): BSDateInfo {
  return adToBs(getNepalTodayDate());
}

/**
 * Computes exact number of days in a Bikram Sambat month (29 to 32)
 * using the verified lookup table inside `nepali-date-converter`.
 */
export function getDaysInBsMonth(year: number, month0: number): number {
  const start = bsToAd(year, month0, 1);
  let count = 28;
  while (count <= 33) {
    const test = new Date(start.getFullYear(), start.getMonth(), start.getDate() + count, 12, 0, 0);
    const bs = adToBs(test);
    if (bs.year !== year || bs.month !== month0) {
      return count;
    }
    count++;
  }
  return 30;
}

export function shiftBsMonth(year: number, month0: number, delta: number): { year: number; month: number } {
  const total = year * 12 + month0 + delta;
  const newYear = Math.floor(total / 12);
  const newMonth = ((total % 12) + 12) % 12;
  return {
    year: Math.max(2000, Math.min(2090, newYear)),
    month: newMonth,
  };
}

export function addDaysToIso(isoDate: string, days: number): string {
  const d = fromIsoDateString(isoDate);
  d.setDate(d.getDate() + days);
  return toIsoDateString(d);
}

/**
 * Returns the 7 days of the Nepali week (Sunday through Saturday) containing `anchorIso`.
 */
export function getNepaliWeek(anchorIso: string): BSDateInfo[] {
  const anchor = fromIsoDateString(anchorIso);
  const dayOfWeek = anchor.getDay(); // 0 = Sun
  const start = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - dayOfWeek, 12, 0, 0);
  const week: BSDateInfo[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i, 12, 0, 0);
    week.push(adToBs(d));
  }
  return week;
}

export interface CalendarCell {
  info: BSDateInfo;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSaturday: boolean;
}

/**
 * Builds a complete 7-column calendar grid for a given BS year and month (0-indexed).
 */
export function getBsMonthGrid(year: number, month0: number): CalendarCell[] {
  const todayIso = toIsoDateString(getNepalTodayDate());
  const firstDayAd = bsToAd(year, month0, 1);
  const firstWeekday = firstDayAd.getDay(); // 0 = Sunday
  const daysInMonth = getDaysInBsMonth(year, month0);

  const cells: CalendarCell[] = [];

  // Leading days from previous BS month
  for (let i = firstWeekday; i > 0; i--) {
    const d = new Date(firstDayAd.getFullYear(), firstDayAd.getMonth(), firstDayAd.getDate() - i, 12, 0, 0);
    const info = adToBs(d);
    cells.push({
      info,
      isCurrentMonth: false,
      isToday: info.isoDate === todayIso,
      isSaturday: info.weekDay === 6,
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(firstDayAd.getFullYear(), firstDayAd.getMonth(), firstDayAd.getDate() + (day - 1), 12, 0, 0);
    const info = adToBs(d);
    cells.push({
      info,
      isCurrentMonth: true,
      isToday: info.isoDate === todayIso,
      isSaturday: info.weekDay === 6,
    });
  }

  // Trailing days to complete the final week row
  const remainder = cells.length % 7;
  if (remainder !== 0) {
    const needed = 7 - remainder;
    const lastAd = cells[cells.length - 1].info.gregorian;
    for (let i = 1; i <= needed; i++) {
      const d = new Date(lastAd.getFullYear(), lastAd.getMonth(), lastAd.getDate() + i, 12, 0, 0);
      const info = adToBs(d);
      cells.push({
        info,
        isCurrentMonth: false,
        isToday: info.isoDate === todayIso,
        isSaturday: info.weekDay === 6,
      });
    }
  }

  return cells;
}

export function getMonthName(month0: number, lang: Language): string {
  return lang === 'ne' ? BS_MONTHS_NE[month0] : BS_MONTHS_EN[month0];
}

export function getWeekdayName(weekDay: number, lang: Language, short = false): string {
  if (lang === 'ne') {
    return short ? WEEKDAYS_NE_SHORT[weekDay] : WEEKDAYS_NE_FULL[weekDay];
  }
  return short ? WEEKDAYS_EN_SHORT[weekDay] : WEEKDAYS_EN_FULL[weekDay];
}

export function formatBsDateDisplay(info: BSDateInfo, lang: Language, includeYear = true): string {
  const monthName = getMonthName(info.month, lang);
  const day = formatNumber(info.day, lang);
  const year = formatNumber(info.year, lang);
  return includeYear ? `${monthName} ${day}, ${year}` : `${monthName} ${day}`;
}

export function formatBsKeyDisplay(bsDateStr: string, lang: Language, includeYear = true): string {
  const { year, month, day } = parseBsKey(bsDateStr);
  const monthName = getMonthName(month, lang);
  return includeYear
    ? `${monthName} ${formatNumber(day, lang)}, ${formatNumber(year, lang)}`
    : `${monthName} ${formatNumber(day, lang)}`;
}

export function formatAdDateDisplay(date: Date, options?: { short?: boolean }): string {
  const day = date.getDate();
  const month = AD_MONTHS_SHORT[date.getMonth()];
  const year = date.getFullYear();
  return options?.short ? `${month} ${day}` : `${month} ${day}, ${year}`;
}

export function getEnglishMonthSpan(year: number, month0: number): string {
  const first = bsToAd(year, month0, 1);
  const days = getDaysInBsMonth(year, month0);
  const last = new Date(first.getFullYear(), first.getMonth(), first.getDate() + days - 1, 12, 0, 0);
  const m1 = AD_MONTHS_SHORT[first.getMonth()];
  const m2 = AD_MONTHS_SHORT[last.getMonth()];
  if (first.getFullYear() !== last.getFullYear()) {
    return `${m1} ${first.getFullYear()} / ${m2} ${last.getFullYear()}`;
  }
  return m1 === m2 ? `${m1} ${first.getFullYear()}` : `${m1} / ${m2} ${first.getFullYear()}`;
}

export function formatNptTime(time24: string, lang: Language): string {
  const [hStr, mStr] = time24.split(':');
  let h = Number(hStr);
  const m = Number(mStr || 0);
  const suffix = lang === 'ne'
    ? (h < 12 ? 'बिहान' : h < 17 ? 'दिउँसो' : h < 20 ? 'साँझ' : 'राति')
    : (h >= 12 ? 'PM' : 'AM');
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const formatted = `${formatNumber(h12, lang)}:${formatNumber(pad2(m), lang)}`;
  return lang === 'ne' ? `${suffix} ${formatted}` : `${formatted} ${suffix} NPT`;
}

export function formatRelativeTime(isoTimestamp: string, lang: Language): string {
  const then = new Date(isoTimestamp).getTime();
  const now = Date.now();
  const diffMin = Math.max(1, Math.round((now - then) / 60000));
  if (diffMin < 60) {
    return lang === 'ne' ? `${toNepaliDigits(diffMin)} मिनेट अघि` : `${diffMin}m ago`;
  }
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) {
    return lang === 'ne' ? `${toNepaliDigits(diffHr)} घण्टा अघि` : `${diffHr}h ago`;
  }
  const diffDay = Math.round(diffHr / 24);
  if (diffDay < 7) {
    return lang === 'ne' ? `${toNepaliDigits(diffDay)} दिन अघि` : `${diffDay}d ago`;
  }
  return formatAdDateDisplay(new Date(isoTimestamp), { short: true });
}

export function getBsYearOptions(): number[] {
  const years: number[] = [];
  for (let y = 2075; y <= 2090; y++) {
    years.push(y);
  }
  return years;
}
