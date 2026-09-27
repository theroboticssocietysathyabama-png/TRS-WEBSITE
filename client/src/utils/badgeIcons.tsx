import type { ReactNode } from 'react';

/**
 * Removes any legacy emojis, unicode symbols (such as ★, ⭐), and excess whitespace from badge labels.
 */
export function cleanBadgeLabel(label?: string, badgeType?: string): string {
  const fallbackMap: Record<string, string> = {
    'future-builder': 'Future Builder',
    'event-architect': 'Event Architect',
    'innovation-builder': 'Innovation Builder',
    'top-performer': 'Top Performer',
    'hall-of-innovators': 'Hall of Innovators',
  };

  const raw = label || (badgeType ? fallbackMap[badgeType] : '') || 'Badge';
  // Strip emojis, stars, and symbols
  const cleaned = raw
    .replace(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|★|⭐|✦|✧/gu, '')
    .trim();

  return cleaned || (badgeType ? fallbackMap[badgeType] : 'Badge');
}

/**
 * Premium SVG icon components for achievement badges.
 */
export function TopPerformerIcon({ size = 13, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2" />
      <path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2" />
      <path d="M4 3h16v6a8 8 0 0 1-16 0V3z" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  );
}

export function EventArchitectIcon({ size = 13, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" fillOpacity="0.22" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

export function InnovationBuilderIcon({ size = 13, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

export function FutureBuilderIcon({ size = 13, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}

export function HallOfInnovatorsIcon({ size = 13, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="6" fill="currentColor" fillOpacity="0.22" />
      <path d="M15.48 12.89L17 22l-5-3-5 3 1.52-9.11" />
    </svg>
  );
}

/**
 * Returns the matching premium SVG icon for a badge type.
 */
export function getBadgeIcon(badgeType: string, size = 13, className?: string): ReactNode {
  switch (badgeType) {
    case 'top-performer':
      return <TopPerformerIcon size={size} className={className} />;
    case 'event-architect':
      return <EventArchitectIcon size={size} className={className} />;
    case 'innovation-builder':
      return <InnovationBuilderIcon size={size} className={className} />;
    case 'future-builder':
      return <FutureBuilderIcon size={size} className={className} />;
    case 'hall-of-innovators':
      return <HallOfInnovatorsIcon size={size} className={className} />;
    default:
      return <FutureBuilderIcon size={size} className={className} />;
  }
}
