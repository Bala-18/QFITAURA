import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';

const DoctorSplash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/doctor/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-6 animate-pulse">
          <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-2xl">
            <Activity className="w-12 h-12 text-blue-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">QFIT Aura</h1>
        <p className="text-blue-100 text-lg">TB Detection System</p>
        <p className="text-blue-200 text-sm mt-2">Doctor Portal</p>
      </div>
    </div>
  );
};

export default DoctorSplash;

