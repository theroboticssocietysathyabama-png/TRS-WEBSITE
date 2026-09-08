export type TickerType = 'event' | 'achievement' | 'recruitment' | 'performer' | 'announcement' | 'blog';

export interface TickerItem {
  _id: string;
  type: TickerType;
  title: string;
  priority: number;
  desc?: string;
  link?: string;
  expiry?: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TickerItemPayload {
  type: TickerType;
  title: string;
  priority?: number;
  desc?: string;
  link?: string;
  expiry?: string;
  enabled?: boolean;
}
