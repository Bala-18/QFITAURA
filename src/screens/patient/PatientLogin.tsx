import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Fingerprint, Eye, EyeOff } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockPatients } from '../../data/mockData';
import toast from 'react-hot-toast';

const PatientLogin = () => {
  const navigate = useNavigate();
  const { login } = useAppStore();

  const [patientId, setPatientId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const patient = mockPatients.find(
        p => p.patientId === patientId || p.phone === patientId
      );

      if (patient && password === 'password123') {
        login(patient);
        toast.success('Login successful!');
        navigate('/patient/dashboard');
      } else {
        toast.error('Invalid patient ID or password');
      }

      setIsLoading(false);
    }, 1000);
  };

  const handleBiometric = () => {
    toast.success('Biometric authentication successful!');
    const patient = mockPatients[0];
    login(patient);
    navigate('/patient/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-green-600 to-green-700 flex items-center justify-center p-4 pb-24">
      
      {/* Login Card */}
      <div className="w-full max-w-md md:max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
            <span className="text-3xl font-bold text-green-600">Q</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">QFIT Aura</h1>
          <p className="text-green-100">Patient Login</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Patient ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Patient ID or Phone Number
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* Login */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or</span>
              </div>
            </div>

            {/* Biometric */}
            <button
              type="button"
              onClick={handleBiometric}
              className="w-full flex items-center justify-center gap-2 border-2 border-gray-300 py-3 rounded-lg font-semibold"
            >
              <Fingerprint className="w-5 h-5" />
              Login with Biometric
            </button>
          </form>

          {/* Demo */}
          <div className="mt-6 p-3 bg-green-50 rounded-lg">
            <p className="text-xs font-medium text-green-800">Demo Credentials</p>
            <p className="text-xs text-green-700">Patient ID: PAT-2024-001</p>
            <p className="text-xs text-green-700">Password: password123</p>
          </div>
        </div>
      </div>

      {/* ✅ BOTTOM SWITCH BAR */}
      <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur border-t border-gray-200 px-4 py-3 z-50">
        <p className="text-center text-sm text-gray-700">
          Are you a Doctor?{' '}
          <button
            onClick={() => navigate('/doctor/login')}
            className="font-semibold text-green-600 hover:underline"
          >
            Switch to Doctor Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default PatientLogin;
