export interface CalendarDateInput {
  year: number;
  month: number; // 1-12
  day?: number;  // 1-31
}

export type DateInput = Date | string | CalendarDateInput;

export interface DurationResult {
  years: number;
  months: number;
  totalMonths: number;
  formatted: string;
  isCurrent: boolean;
}

export interface ExperiencePeriodInput {
  startDate: DateInput;
  endDate?: DateInput | null;
}

/**
 * Parses a date input into a local-midnight Date object using explicit calendar
 * year, month, and day components so UTC-vs-local timezone offsets never shift
 * birthdays or month boundaries.
 */
export function parseLocalDate(input: DateInput): Date {
  if (input instanceof Date) {
    if (Number.isNaN(input.getTime())) {
      throw new Error('Invalid Date instance provided to parseLocalDate.');
    }
    return new Date(input.getFullYear(), input.getMonth(), input.getDate());
  }

  if (typeof input === 'object' && input !== null) {
    const { year, month, day = 1 } = input;
    const localDate = new Date(year, month - 1, day);
    if (
      localDate.getFullYear() !== year ||
      localDate.getMonth() !== month - 1 ||
      localDate.getDate() !== day
    ) {
      throw new Error(`Invalid calendar date object: ${JSON.stringify(input)}`);
    }
    return localDate;
  }

  if (typeof input === 'string') {
    const trimmed = input.trim();

    // DD/MM/YYYY
    const ddmmyyyy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
    if (ddmmyyyy) {
      const day = Number(ddmmyyyy[1]);
      const month = Number(ddmmyyyy[2]);
      const year = Number(ddmmyyyy[3]);
      return parseLocalDate({ year, month, day });
    }

    // YYYY-MM-DD
    const yyyymmdd = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmed);
    if (yyyymmdd) {
      const year = Number(yyyymmdd[1]);
      const month = Number(yyyymmdd[2]);
      const day = Number(yyyymmdd[3]);
      return parseLocalDate({ year, month, day });
    }

    // YYYY-MM
    const yyyymm = /^(\d{4})-(\d{1,2})$/.exec(trimmed);
    if (yyyymm) {
      const year = Number(yyyymm[1]);
      const month = Number(yyyymm[2]);
      return parseLocalDate({ year, month, day: 1 });
    }

    const fallback = new Date(trimmed);
    if (!Number.isNaN(fallback.getTime())) {
      return new Date(
        fallback.getFullYear(),
        fallback.getMonth(),
        fallback.getDate()
      );
    }
  }

  throw new Error(`Unable to parse date input: ${String(input)}`);
}

/**
 * Checks whether an endDate value represents ongoing ("Present") employment.
 */
export function isCurrentEmployment(endDate?: DateInput | null): boolean {
  if (endDate === null || endDate === undefined) {
    return true;
  }
  if (typeof endDate === 'string') {
    const normalized = endDate.trim().toLowerCase();
    return normalized === '' || normalized === 'present';
  }
  return false;
}

/**
 * Calculates exact age in full years from dateOfBirth as of referenceDate
 * using local calendar year, month, and day comparison.
 */
export function calculateAge(
  dateOfBirth: DateInput,
  referenceDate: DateInput = new Date()
): number {
  const dob = parseLocalDate(dateOfBirth);
  const ref = parseLocalDate(referenceDate);

  let age = ref.getFullYear() - dob.getFullYear();
  const monthDiff = ref.getMonth() - dob.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && ref.getDate() < dob.getDate())) {
    age -= 1;
  }

  return Math.max(0, age);
}

/**
 * Formats a total number of months into LinkedIn-style duration text
 * (e.g., "1 mo", "9 mos", "1 yr", "1 yr 2 mos", "2 yrs 4 mos").
 */
export function formatDuration(totalMonths: number): string {
  if (totalMonths <= 0) {
    return '0 mos';
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
  }

  return parts.join(' ');
}

/**
 * Calculates LinkedIn-style inclusive month duration between startDate and
 * endDate (or referenceDate when endDate is null/"Present").
 */
export function calculateExperienceDuration(
  startDate: DateInput,
  endDate: DateInput | null = null,
  referenceDate: DateInput = new Date()
): DurationResult {
  const isCurrent = isCurrentEmployment(endDate);
  const start = parseLocalDate(startDate);
  const end = isCurrent
    ? parseLocalDate(referenceDate)
    : parseLocalDate(endDate as DateInput);

  const rawMonthDiff =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  const totalMonths = rawMonthDiff < 0 ? 0 : rawMonthDiff + 1;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return {
    years,
    months,
    totalMonths,
    formatted: formatDuration(totalMonths),
    isCurrent,
  };
}

/**
 * Calculates total non-overlapping career duration across an array of experiences.
 */
export function calculateTotalExperience(
  experiences: ExperiencePeriodInput[],
  referenceDate: DateInput = new Date()
): DurationResult {
  const ref = parseLocalDate(referenceDate);

  const intervals = experiences
    .map((exp) => {
      const start = parseLocalDate(exp.startDate);
      const end = isCurrentEmployment(exp.endDate)
        ? ref
        : parseLocalDate(exp.endDate as DateInput);
      const startIdx = start.getFullYear() * 12 + start.getMonth();
      const endIdx = end.getFullYear() * 12 + end.getMonth();
      return { startIdx, endIdx };
    })
    .filter((interval) => interval.endIdx >= interval.startIdx)
    .sort((a, b) => a.startIdx - b.startIdx);

  if (intervals.length === 0) {
    return {
      years: 0,
      months: 0,
      totalMonths: 0,
      formatted: formatDuration(0),
      isCurrent: false,
    };
  }

  const merged: Array<{ startIdx: number; endIdx: number }> = [intervals[0]];
  for (let i = 1; i < intervals.length; i += 1) {
    const current = intervals[i];
    const last = merged[merged.length - 1];
    if (current.startIdx <= last.endIdx + 1) {
      last.endIdx = Math.max(last.endIdx, current.endIdx);
    } else {
      merged.push(current);
    }
  }

  const totalMonths = merged.reduce(
    (sum, interval) => sum + (interval.endIdx - interval.startIdx + 1),
    0
  );

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    totalMonths,
    formatted: formatDuration(totalMonths),
    isCurrent: experiences.some((exp) => isCurrentEmployment(exp.endDate)),
  };
}

/**
 * Formats a date into "Month Year" (e.g., "April 2026").
 */
export function formatMonthYear(
  dateInput: DateInput,
  locale = 'en-US'
): string {
  const date = parseLocalDate(dateInput);
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Formats an employment period as "Month Year – Month Year" or "Month Year – Present".
 */
export function formatEmploymentPeriod(
  startDate: DateInput,
  endDate: DateInput | null = null,
  locale = 'en-US'
): string {
  const startLabel = formatMonthYear(startDate, locale);
  const endLabel = isCurrentEmployment(endDate)
    ? 'Present'
    : formatMonthYear(endDate as DateInput, locale);

  return `${startLabel} – ${endLabel}`;
}
