import { Lunar, Solar } from 'lunar-javascript';

export const calculateDaysUntilBirthday = (birthDate: string, calendarType: 'solar' | 'lunar' = 'solar'): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // Parse YYYY-MM-DD
  const [yStr, mStr, dStr] = birthDate.split('-');
  const bYear = parseInt(yStr);
  const bMonth = parseInt(mStr);
  const bDay = parseInt(dStr);
  
  if (calendarType === 'solar') {
    const currentYear = today.getFullYear();
    // bMonth is 1-based, JS Date month is 0-based
    let nextBirthday = new Date(currentYear, bMonth - 1, bDay);
    
    if (nextBirthday < today) {
      nextBirthday.setFullYear(currentYear + 1);
    }
    
    const diffTime = nextBirthday.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  } else {
    // Lunar Birthday Calculation
    const currentYear = today.getFullYear();
    let minDays = 999;
    
    // Check current year and next year
    for (let y = currentYear; y <= currentYear + 1; y++) {
        try {
            // Find the Solar date for the Lunar Birthday (y, bMonth, bDay)
            const lunar = Lunar.fromYmd(y, bMonth, bDay);
            const solar = lunar.getSolar();
            // Solar month is 1-based in lunar-javascript
            const solarDate = new Date(solar.getYear(), solar.getMonth() - 1, solar.getDay());
            
            // Calculate days diff
            const diffTime = solarDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays >= 0 && diffDays < minDays) {
                minDays = diffDays;
            }
        } catch (e) {
            continue;
        }
    }
    
    return minDays === 999 ? 0 : minDays;
  }
};

export const formatDate = (dateString: string): string => {
  // If dateString is already formatted as YYYY-MM-DD, we can parse it
  // But if it's a lunar string stored in YYYY-MM-DD format, this might be misleading if we want the Solar equivalent.
  // This function seems to be used to display "Solar Date" in the detail page.
  // If we pass a "Lunar Date String" here, it will just format the numbers.
  // We should update the usage site or make this function smarter.
  // For now, let's keep it simple as a string formatter.
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const formatBirthDate = (dateString: string, calendarType: 'solar' | 'lunar' = 'solar'): string => {
  const [yStr, mStr, dStr] = dateString.split('-');
  const bYear = parseInt(yStr);
  const bMonth = parseInt(mStr);
  const bDay = parseInt(dStr);
  
  if (calendarType === 'solar') {
    return `${bMonth}月${bDay}日 (公历)`;
  } else {
    try {
        const lunar = Lunar.fromYmd(bYear, bMonth, bDay);
        return `${lunar.getMonthInChinese()}月${lunar.getDayInChinese()} (农历)`;
    } catch (e) {
        return `${bMonth}月${bDay}日 (农历)`;
    }
  }
};

export const calculateAge = (birthDate: string, calendarType: 'solar' | 'lunar' = 'solar'): number => {
  const today = new Date();
  const [yStr] = birthDate.split('-');
  const bYear = parseInt(yStr);
  return today.getFullYear() - bYear;
};

// Helper to get Solar Date string from Lunar YYYY-MM-DD
export const getSolarDateFromLunar = (lunarDateString: string): string => {
    const [yStr, mStr, dStr] = lunarDateString.split('-');
    const bYear = parseInt(yStr);
    const bMonth = parseInt(mStr);
    const bDay = parseInt(dStr);
    
    try {
        const lunar = Lunar.fromYmd(bYear, bMonth, bDay);
        const solar = lunar.getSolar();
        return `${solar.getYear()}年${solar.getMonth()}月${solar.getDay()}日`;
    } catch (e) {
        return '';
    }
}
