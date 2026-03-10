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
  const [birthDate, setBirthDate] = useState(initialData?.birthDate || '');
  const [calendarType, setCalendarType] = useState<'solar' | 'lunar'>(initialData?.calendarType || 'solar');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !birthDate) return;
    onSubmit({ name, birthDate, calendarType });
  };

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

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          {calendarType === 'solar' ? '生日日期' : '出生当天的公历日期'}
        </label>
        {calendarType === 'lunar' && (
           <p className="text-xs text-gray-500 mb-2">
             请输入出生当天的公历日期，系统会自动转换为农历进行提醒。
           </p>
        )}
        <input
          type="date"
          id="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
        />
      </div>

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
