import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import BirthdayForm from '../components/BirthdayForm';
import { useBirthdayStore } from '../store/birthdayStore';
import { Birthday } from '../types';

const EditBirthday: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getBirthday, updateBirthday } = useBirthdayStore();
  const birthday = id ? getBirthday(id) : undefined;

  useEffect(() => {
    if (!birthday && id) {
      navigate('/');
    }
  }, [birthday, id, navigate]);

  const handleSubmit = (data: Omit<Birthday, 'id' | 'createdAt'>) => {
    if (id) {
      updateBirthday(id, data);
      navigate(`/detail/${id}`);
    }
  };

  if (!birthday) return null;

  return (
    <Layout title="编辑生日">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <BirthdayForm 
          initialData={{ 
            name: birthday.name, 
            birthDate: birthday.birthDate,
            calendarType: birthday.calendarType
          }}
          onSubmit={handleSubmit} 
          submitLabel="保存" 
        />
      </div>
    </Layout>
  );
};

export default EditBirthday;
