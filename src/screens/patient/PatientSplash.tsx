import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';

const PatientSplash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/patient/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-green-600 to-green-700 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-6 animate-pulse">
          <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-2xl">
            <Heart className="w-12 h-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">QFIT Aura</h1>
        <p className="text-green-100 text-lg">TB Care Companion</p>
        <p className="text-green-200 text-sm mt-2">Patient Portal</p>
      </div>
    </div>
  );
};

export default PatientSplash;

