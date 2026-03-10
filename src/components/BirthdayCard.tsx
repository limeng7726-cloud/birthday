import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Cake, Calendar } from 'lucide-react';
import { Birthday } from '../types';
import { calculateDaysUntilBirthday, formatBirthDate, calculateAge } from '../utils/date';

interface BirthdayCardProps {
  birthday: Birthday;
}

const BirthdayCard: React.FC<BirthdayCardProps> = ({ birthday }) => {
  const navigate = useNavigate();
  const daysUntil = calculateDaysUntilBirthday(birthday.birthDate, birthday.calendarType);
  const age = calculateAge(birthday.birthDate, birthday.calendarType);
  const nextAge = age + 1;

  const handleClick = () => {
    navigate(`/detail/${birthday.id}`);
  };

  // Determine card style based on urgency
  const isUrgent = daysUntil <= 7;
  const isToday = daysUntil === 0;

  return (
    <div 
      onClick={handleClick}
      className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer mb-3 relative overflow-hidden ${
        isToday ? 'border-orange-300 ring-2 ring-orange-100' : ''
      }`}
    >
      {isUrgent && !isToday && (
        <div className="absolute top-0 right-0 bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-bl-lg font-medium">
          即将到来
        </div>
      )}
      
      {isToday && (
        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs px-2 py-1 rounded-bl-lg font-medium animate-pulse">
          今天生日！
        </div>
      )}

      <div className="flex justify-between items-center">
        <div className="flex items-start gap-3">
          <div className={`p-3 rounded-full flex items-center justify-center ${isToday ? 'bg-orange-100' : 'bg-gray-100 text-gray-500'}`}>
            {isToday ? (
              <span className="text-2xl leading-none animate-bounce" role="img" aria-label="birthday cake">🎂</span>
            ) : (
              <Cake size={24} />
            )}
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{birthday.name}</h3>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <Calendar size={14} className="mr-1" />
              <span>{formatBirthDate(birthday.birthDate, birthday.calendarType)}</span>
              <span className="mx-2">•</span>
              <span>{nextAge}岁</span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          {isToday ? (
            <div className="text-orange-500 font-bold text-lg">
              生日快乐
            </div>
          ) : (
            <div className="flex flex-col items-end">
              <span className="text-3xl font-bold text-orange-500 leading-none">{daysUntil}</span>
              <span className="text-xs text-gray-400 mt-1">天后</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BirthdayCard;
