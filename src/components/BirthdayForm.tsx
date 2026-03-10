import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Birthday } from '../types';

interface BirthdayFormProps {
  initialData?: Omit<Birthday, 'id' | 'createdAt'>;
  onSubmit: (data: Omit<Birthday, 'id' | 'createdAt'>) => void;
  submitLabel: string;
}

const BirthdayForm: React.FC<BirthdayFormProps> = ({ initialData, onSubmit, submitLabel }) => {
  const navigate = useNavigate();
  const [name, setName] = useState(initialData?.name || '');
  
  // For solar, birthDate is YYYY-MM-DD
  // For lunar, we will construct YYYY-MM-DD from separate fields
  const [birthDate, setBirthDate] = useState(initialData?.birthDate || '');
  const [calendarType, setCalendarType] = useState<'solar' | 'lunar'>(initialData?.calendarType || 'solar');

  // Lunar fields
  const [lunarYear, setLunarYear] = useState(() => {
    if (initialData?.calendarType === 'lunar' && initialData.birthDate) {
      return initialData.birthDate.split('-')[0];
    }
    return '';
  });
  const [lunarMonth, setLunarMonth] = useState(() => {
    if (initialData?.calendarType === 'lunar' && initialData.birthDate) {
      return parseInt(initialData.birthDate.split('-')[1]).toString();
    }
    return '1';
  });
  const [lunarDay, setLunarDay] = useState(() => {
    if (initialData?.calendarType === 'lunar' && initialData.birthDate) {
      return parseInt(initialData.birthDate.split('-')[2]).toString();
    }
    return '1';
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    let finalDate = birthDate;

    if (calendarType === 'lunar') {
      if (!lunarYear || !lunarMonth || !lunarDay) return;
      // Construct YYYY-MM-DD for storage
      // Pad month and day with 0 if needed
      const m = lunarMonth.padStart(2, '0');
      const d = lunarDay.padStart(2, '0');
      finalDate = `${lunarYear}-${m}-${d}`;
    } else {
      if (!birthDate) return;
    }

    onSubmit({ name, birthDate: finalDate, calendarType });
  };

  // Generate arrays for selects
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const lunarMonths = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月'];
  const lunarDays = [
    '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
    '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
    '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          姓名
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
          placeholder="请输入姓名"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          生日类型
        </label>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setCalendarType('solar')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              calendarType === 'solar'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            公历 (阳历)
          </button>
          <button
            type="button"
            onClick={() => setCalendarType('lunar')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              calendarType === 'lunar'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            农历 (阴历)
          </button>
        </div>
      </div>

      {calendarType === 'solar' ? (
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            生日日期
          </label>
          <input
            type="date"
            id="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label htmlFor="lunarYear" className="block text-sm font-medium text-gray-700 mb-1">
              出生年份
            </label>
            <input
              type="number"
              id="lunarYear"
              value={lunarYear}
              onChange={(e) => setLunarYear(e.target.value)}
              required
              min="1900"
              max={new Date().getFullYear()}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
              placeholder="例如：1990"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="lunarMonth" className="block text-sm font-medium text-gray-700 mb-1">
                农历月份
              </label>
              <select
                id="lunarMonth"
                value={lunarMonth}
                onChange={(e) => setLunarMonth(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all bg-white"
              >
                {months.map((m, index) => (
                  <option key={m} value={m}>
                    {lunarMonths[index]}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="lunarDay" className="block text-sm font-medium text-gray-700 mb-1">
                农历日期
              </label>
              <select
                id="lunarDay"
                value={lunarDay}
                onChange={(e) => setLunarDay(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all bg-white"
              >
                {days.map((d, index) => (
                  <option key={d} value={d}>
                    {lunarDays[index]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex-1 py-3 px-4 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors"
        >
          取消
        </button>
        <button
          type="submit"
          className="flex-1 py-3 px-4 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600 active:bg-orange-700 shadow-md hover:shadow-lg transition-all"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

export default BirthdayForm;
