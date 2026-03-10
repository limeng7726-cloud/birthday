import { Lunar, Solar } from 'lunar-javascript';

export const calculateDaysUntilBirthday = (birthDate: string, calendarType: 'solar' | 'lunar' = 'solar'): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const birth = new Date(birthDate);
  const birthYear = birth.getFullYear();
  const birthMonth = birth.getMonth() + 1; // 1-12
  const birthDay = birth.getDate();
  
  if (calendarType === 'solar') {
    const currentYear = today.getFullYear();
    let nextBirthday = new Date(currentYear, birthMonth - 1, birthDay);
    
    if (nextBirthday < today) {
      nextBirthday.setFullYear(currentYear + 1);
    }
    
    const diffTime = nextBirthday.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  } else {
    // Lunar Birthday Calculation
    // 1. Get the Lunar date from the Solar birth date
    const solarBirth = Solar.fromYmd(birthYear, birthMonth, birthDay);
    const lunarBirth = solarBirth.getLunar();
    const lunarMonth = lunarBirth.getMonth();
    const lunarDay = lunarBirth.getDay();
    
    // 2. Find the next occurrence of this Lunar Month/Day
    const currentYear = today.getFullYear();
    
    let nextBirthdaySolar: Solar | null = null;
    let minDays = 999;
    
    // Check current year and next year
    for (let y = currentYear; y <= currentYear + 1; y++) {
        // Create Lunar date for this year
        // We need to handle leap months? 
        // simplistic approach: match month and day.
        // lunar-javascript's Lunar.fromYmd(year, month, day) handles it.
        // If the birth month was a leap month, lunarBirth.getMonth() returns the month number (e.g. 4).
        // If we just use that number, we celebrate on the non-leap month (or the first one).
        
        try {
            const lunar = Lunar.fromYmd(y, lunarMonth, lunarDay);
            const solar = lunar.getSolar();
            const solarDate = new Date(solar.getYear(), solar.getMonth() - 1, solar.getDay());
            
            // Calculate days diff
            const diffTime = solarDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays >= 0 && diffDays < minDays) {
                minDays = diffDays;
                nextBirthdaySolar = solar;
            }
        } catch (e) {
            continue;
        }
    }
    
    return minDays === 999 ? 0 : minDays;
  }
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const formatBirthDate = (dateString: string, calendarType: 'solar' | 'lunar' = 'solar'): string => {
  const date = new Date(dateString);
  const m = date.getMonth() + 1;
  const d = date.getDate();
  
  if (calendarType === 'solar') {
    return `${m}月${d}日 (公历)`;
  } else {
    try {
        const solar = Solar.fromYmd(date.getFullYear(), m, d);
        const lunar = solar.getLunar();
        return `${lunar.getMonthInChinese()}月${lunar.getDayInChinese()} (农历)`;
    } catch (e) {
        return `${m}月${d}日 (农历)`;
    }
  }
};

export const calculateAge = (birthDate: string, calendarType: 'solar' | 'lunar' = 'solar'): number => {
  const today = new Date();
  const birth = new Date(birthDate);
  const birthYear = birth.getFullYear();
  
  if (calendarType === 'solar') {
    let age = today.getFullYear() - birthYear;
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  } else {
    const solar = Solar.fromYmd(birthYear, birth.getMonth() + 1, birth.getDate());
    const lunar = solar.getLunar();
    const currentLunarYear = Lunar.fromDate(today).getYear();
    return currentLunarYear - lunar.getYear();
  }
};
