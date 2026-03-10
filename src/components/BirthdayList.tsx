import React from 'react';
import { useBirthdayStore } from '../store/birthdayStore';
import BirthdayCard from './BirthdayCard';
import { calculateDaysUntilBirthday } from '../utils/date';
import { Gift } from 'lucide-react';

const BirthdayList: React.FC = () => {
  const { birthdays } = useBirthdayStore();

  const sortedBirthdays = [...birthdays].sort((a, b) => {
    const daysA = calculateDaysUntilBirthday(a.birthDate, a.calendarType);
    const daysB = calculateDaysUntilBirthday(b.birthDate, b.calendarType);
    return daysA - daysB;
  });

  if (birthdays.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400">
        <Gift size={48} className="mb-4 text-orange-200" />
        <p className="text-lg">还没有添加生日记录</p>
        <p className="text-sm">点击右下角按钮添加</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sortedBirthdays.map((birthday) => (
        <BirthdayCard key={birthday.id} birthday={birthday} />
      ))}
    </div>
  );
};

export default BirthdayList;
