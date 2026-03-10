import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Layout from '../components/Layout';
import BirthdayList from '../components/BirthdayList';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout title="生日列表">
      <BirthdayList />
      
      <button
        onClick={() => navigate('/add')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-orange-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-600 active:scale-95 transition-all z-20"
        aria-label="添加生日"
      >
        <Plus size={28} />
      </button>
    </Layout>
  );
};

export default Home;
