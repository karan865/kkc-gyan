export interface CalendarRow {
  exam: string;
  notification?: string;
  applyBy?: string;
  examWindow?: string;
  status: 'tentative' | 'confirmed' | 'done';
  source: string;
  checkedOn: string;
}

export const SSC_CALENDAR: CalendarRow[] = [];
export const JPSC_CALENDAR: CalendarRow[] = [];
