export interface TimeRangeMinutes {
  open: number;
  close: number;
}

const ALWAYS_OPEN_PATTERNS = [/open\s*24\s*hours/i, /24\s*hours/i];

function parseClockToken(token: string): number | null {
  const match = token.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) {
    return null;
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();

  if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) {
    return null;
  }

  if (period === 'AM') {
    hours = hours === 12 ? 0 : hours;
  } else {
    hours = hours === 12 ? 12 : hours + 12;
  }

  return hours * 60 + minutes;
}

export function parseOpeningHours(
  openingHours: string,
): TimeRangeMinutes[] | 'always' | null {
  const normalized = openingHours.trim();
  if (!normalized) {
    return null;
  }

  if (ALWAYS_OPEN_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return 'always';
  }

  const segments = normalized.split(',').map((segment) => segment.trim());
  const ranges: TimeRangeMinutes[] = [];

  for (const segment of segments) {
    const parts = segment.split(/\s*-\s*/);
    if (parts.length !== 2) {
      continue;
    }

    const open = parseClockToken(parts[0]);
    const close = parseClockToken(parts[1]);
    if (open == null || close == null || close <= open) {
      continue;
    }

    ranges.push({ open, close });
  }

  return ranges.length > 0 ? ranges : null;
}

export function isVisitOutsideOpeningHours(
  startMinutes: number,
  endMinutes: number,
  openingHours: string,
): boolean {
  const parsed = parseOpeningHours(openingHours);

  if (parsed == null || parsed === 'always') {
    return false;
  }

  const fitsInRange = parsed.some(
    (range) => startMinutes >= range.open && endMinutes <= range.close,
  );

  return !fitsInRange;
}
