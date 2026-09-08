export type BadgeType =
  | 'future-builder'
  | 'event-architect'
  | 'innovation-builder'
  | 'top-performer'
  | 'hall-of-innovators';

export interface Badge {
  _id: string;
  memberId?: string;
  memberName: string;
  badgeType: BadgeType;
  badgeLabel: string;
  assignedAt: string;
}

export interface AssignBadgePayload {
  memberId?: string;
  memberName?: string;
  badgeType: BadgeType;
}
