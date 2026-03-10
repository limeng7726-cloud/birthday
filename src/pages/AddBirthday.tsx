import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import BirthdayForm from '../components/BirthdayForm';
import { useBirthdayStore } from '../store/birthdayStore';
import { Birthday } from '../types';

const AddBirthday: React.FC = () => {
  const navigate = useNavigate();
  const { addBirthday } = useBirthdayStore();

  const handleSubmit = (data: Omit<Birthday, 'id' | 'createdAt'>) => {
    addBirthday(data);
    navigate('/');
  };

  return (
    <Layout title="添加生日">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <BirthdayForm onSubmit={handleSubmit} submitLabel="添加" />
      </div>
    </Layout>
  );
};

export default AddBirthday;
