import React, { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar, Trash2, Edit, ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout';
import { useBirthdayStore } from '../store/birthdayStore';
import { calculateDaysUntilBirthday, calculateAge, formatDate, formatBirthDate } from '../utils/date';
import confetti from 'canvas-confetti';

const BirthdayDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getBirthday, deleteBirthday } = useBirthdayStore();
  const birthday = id ? getBirthday(id) : undefined;
  const confettiIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const daysUntil = birthday ? calculateDaysUntilBirthday(birthday.birthDate, birthday.calendarType) : -1;
  const isToday = daysUntil === 0;

  useEffect(() => {
    if (!birthday && id) {
      navigate('/');
      return;
    }

    if (isToday) {
      // Trigger initial confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Set up periodic confetti
      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      confettiIntervalRef.current = setInterval(() => {
        const timeLeft = 15 * 1000; // Just a placeholder for animation logic
        
        confetti({
          particleCount: 50,
          startVelocity: 30,
          spread: 360,
          ticks: 60,
          origin: {
            x: Math.random(),
            // since they fall down, start a bit higher than random
            y: Math.random() - 0.2
          }
        });
      }, 3000);
    }

    return () => {
      if (confettiIntervalRef.current) {
        clearInterval(confettiIntervalRef.current);
      }
    };
  }, [birthday, id, navigate, isToday]);

  if (!birthday) return null;

  const handleDelete = () => {
    if (window.confirm('确定要删除这个生日记录吗？')) {
      if (id) {
        deleteBirthday(id);
        navigate('/');
      }
    }
  };

  const age = calculateAge(birthday.birthDate, birthday.calendarType);
  const nextAge = age + 1;

  return (
    <Layout 
      title="生日详情"
      action={
        <button 
          onClick={() => navigate('/')} 
          className="text-white hover:text-orange-100"
        >
          <ArrowLeft size={24} />
        </button>
      }
    >
      <div className="space-y-6">
        {/* Countdown Card */}
        <div className={`bg-white rounded-2xl p-8 text-center shadow-md border-2 ${isToday ? 'border-orange-500 ring-4 ring-orange-100' : 'border-orange-100'}`}>
          {isToday ? (
            <div className="animate-bounce">
              <h2 className="text-4xl font-bold text-orange-500 mb-2">🎉 生日快乐！ 🎉</h2>
              <p className="text-gray-600">今天是 {birthday.name} 的生日</p>
              <button 
                onClick={() => {
                  confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                  });
                }}
                className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-medium hover:bg-orange-600 active:scale-95 transition-all"
              >
                再次撒花 🎊
              </button>
            </div>
          ) : (
            <div>
              <p className="text-gray-500 mb-2">距离下次生日还有</p>
              <div className="text-6xl font-bold text-orange-500 mb-2">{daysUntil}</div>
              <p className="text-gray-500">天</p>
            </div>
          )}
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <span className="text-gray-500">姓名</span>
            <span className="font-bold text-lg text-gray-800">{birthday.name}</span>
          </div>

          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
             <span className="text-gray-500">生日类型</span>
             <span className="font-medium text-gray-800">
               {birthday.calendarType === 'lunar' ? '农历 (阴历)' : '公历 (阳历)'}
             </span>
           </div>
          
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <span className="text-gray-500">生日日期</span>
            <div className="flex flex-col items-end">
              <div className="flex items-center">
                <Calendar size={16} className="text-gray-400 mr-2" />
                <span className="font-medium text-gray-800">{formatBirthDate(birthday.birthDate, birthday.calendarType)}</span>
              </div>
              {birthday.calendarType === 'lunar' && (
                <span className="text-xs text-gray-400 mt-1">
                  公历: {formatDate(birthday.birthDate)}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <span className="text-gray-500">当前年龄</span>
            <span className="font-medium text-gray-800">{age} 岁</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500">下一次生日</span>
            <span className="font-medium text-gray-800">{nextAge} 岁</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate(`/edit/${id}`)}
            className="flex-1 bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-medium flex items-center justify-center hover:bg-gray-50 active:bg-gray-100 transition-colors shadow-sm"
          >
            <Edit size={20} className="mr-2" />
            编辑
          </button>
          
          <button
            onClick={handleDelete}
            className="flex-1 bg-white border border-red-200 text-red-500 py-3 rounded-xl font-medium flex items-center justify-center hover:bg-red-50 active:bg-red-100 transition-colors shadow-sm"
          >
            <Trash2 size={20} className="mr-2" />
            删除
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default BirthdayDetail;
