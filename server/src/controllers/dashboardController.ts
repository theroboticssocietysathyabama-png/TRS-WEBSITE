import { Request, Response } from 'express';
import Member from '../models/Member';
import Event from '../models/Event';

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

interface ParsedDateParts {
  year: number;
  monthIndex: number; // 0-indexed
  day: number;
}

interface ParsedTimePoint {
  hours: number;
  minutes: number;
  totalMinutes: number;
}

function parseIsoDateParts(dateStr?: string): ParsedDateParts | null {
  if (typeof dateStr !== 'string') return null;
  const trimmed = dateStr.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:[T\s].*)?$/.exec(trimmed);
  if (!match) return null;

  const year = parseInt(match[1], 10);
  const monthIndex = parseInt(match[2], 10) - 1;
  const day = parseInt(match[3], 10);

  if (year < 1900 || year > 2100 || monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) {
    return null;
  }

  // Reject impossible calendar dates (e.g. 2026-02-30) that Date.UTC would otherwise roll forward
  const verify = new Date(Date.UTC(year, monthIndex, day));
  if (
    verify.getUTCFullYear() !== year ||
    verify.getUTCMonth() !== monthIndex ||
    verify.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, monthIndex, day };
}

function parseTimePoints(timeStr?: string): ParsedTimePoint[] {
  if (typeof timeStr !== 'string') return [];
  const cleanTime = timeStr.trim().toLowerCase().replace(/([ap])\.m\./g, '$1m');
  if (!cleanTime) return [];

  // Require either ":MM" (24h or 12h) or an explicit am/pm suffix so unrelated numbers like "(Room 9)" are ignored
  const timeRegex = /(\d{1,2})(?::(\d{2})(?::\d{2})?\s*(am|pm)?|\s*(am|pm))\b/gi;
  const points: ParsedTimePoint[] = [];

  for (const m of cleanTime.matchAll(timeRegex)) {
    const idx = m.index ?? 0;
    if (idx > 0 && /[\d.:]/.test(cleanTime[idx - 1])) continue;

    let h = parseInt(m[1], 10);
    const min = m[2] ? parseInt(m[2], 10) : 0;
    const meridiem = m[3] || m[4];

    if (min < 0 || min > 59 || h < 0 || h > 23) continue;
    if (meridiem) {
      if (h < 1 || h > 12) continue;
      if (meridiem === 'pm' && h < 12) h += 12;
      if (meridiem === 'am' && h === 12) h = 0;
    }

    points.push({ hours: h, minutes: min, totalMinutes: h * 60 + min });
  }
  return points;
}

export function getEventStatus(dateStr?: string, timeStr?: string, nowMs: number = Date.now()): 'upcoming' | 'completed' {
  const dateParts = parseIsoDateParts(dateStr);
  if (!dateParts) return 'upcoming';

  let hours = 23;
  let minutes = 59;
  let seconds = 59;
  let dayOffset = 0;

  const points = parseTimePoints(timeStr);
  if (points.length === 1) {
    hours = points[0].hours;
    minutes = points[0].minutes;
    seconds = 0;
  } else if (points.length >= 2) {
    const start = points[0];
    const end = points[points.length - 1];
    hours = end.hours;
    minutes = end.minutes;
    seconds = 0;
    // Handle overnight events crossing midnight (e.g. "10:00 PM - 2:00 AM" or "22:00 - 02:00")
    if (end.totalMinutes < start.totalMinutes) {
      dayOffset = 1;
    }
  }

  // Evaluate event time strictly in IST (Asia/Kolkata, UTC+05:30) consistently across hosts
  const eventTimestamp =
    Date.UTC(dateParts.year, dateParts.monthIndex, dateParts.day + dayOffset, hours, minutes, seconds, 0) -
    IST_OFFSET_MS;
  if (Number.isNaN(eventTimestamp)) return 'upcoming';
  return eventTimestamp < nowMs ? 'completed' : 'upcoming';
}

export async function getStats(_req: Request, res: Response): Promise<void> {
  try {
    const [teamCount, rawEvents] = await Promise.all([
      Member.countDocuments({ isActive: true }),
      Event.find({}).sort({ createdAt: -1 }).lean()
    ]) as [number, any[]];

    const events = rawEvents.map(e => ({
      ...e,
      status: getEventStatus(e.date, e.time),
    }));

    const eventsCount = events.length;
    const upcomingCount = events.filter(e => e.status === 'upcoming').length;
    const completedCount = events.filter(e => e.status === 'completed').length;

    res.json({
      teamCount,
      eventsCount,
      upcomingCount,
      completedCount,
      eventsAll: events
    });
  } catch (err) {
    console.error('Get stats error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}
