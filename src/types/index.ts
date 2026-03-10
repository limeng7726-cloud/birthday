export interface Birthday {
  id: string;
  name: string;
  birthDate: string; // YYYY-MM-DD (If calendarType is 'lunar', this is Lunar date: YYYY-MM-DD)
  calendarType: 'solar' | 'lunar';
  createdAt: string;
}
