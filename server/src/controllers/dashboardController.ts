import { Request, Response } from 'express';
import Member from '../models/Member';
import Event from '../models/Event';

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

interface ParsedTimePoint {
  hours: number;
  minutes: number;
  totalMinutes: number;
}

function parseTimePoints(timeStr?: string): ParsedTimePoint[] {
  if (!timeStr) return [];
  const cleanTime = timeStr.trim().toLowerCase();
  const matches = Array.from(cleanTime.matchAll(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/g));
  const points: ParsedTimePoint[] = [];

  for (const m of matches) {
    let h = parseInt(m[1], 10);
    const min = m[2] ? parseInt(m[2], 10) : 0;
    const meridiem = m[3];
    if (min > 59 || h > 23) continue;
    if (meridiem) {
      if (h > 12) continue;
      if (meridiem === 'pm' && h < 12) h += 12;
      if (meridiem === 'am' && h === 12) h = 0;
    }
    points.push({ hours: h, minutes: min, totalMinutes: h * 60 + min });
  }
  return points;
}

export function getEventStatus(dateStr?: string, timeStr?: string, nowMs: number = Date.now()): 'upcoming' | 'completed' {
  if (!dateStr) return 'upcoming';

  const parts = dateStr.trim().split('-');
  if (parts.length !== 3) return 'upcoming';
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // 0-indexed
  const day = parseInt(parts[2], 10);
  if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) return 'upcoming';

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
  const eventTimestamp = Date.UTC(year, month, day + dayOffset, hours, minutes, seconds, 0) - IST_OFFSET_MS;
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
