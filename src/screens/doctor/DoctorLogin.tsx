import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Fingerprint, Eye, EyeOff } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockDoctors } from '../../data/mockData';
import toast from 'react-hot-toast';

const DoctorLogin = () => {
  const navigate = useNavigate();
  const { login } = useAppStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const doctor = mockDoctors.find(d => d.email === email);

      if (doctor && password === 'password123') {
        login(doctor);
        toast.success('Login successful!');
        navigate('/doctor/dashboard');
      } else {
        toast.error('Invalid email or password');
      }

      setIsLoading(false);
    }, 1000);
  };

  const handleBiometric = () => {
    toast.success('Biometric authentication successful!');
    const doctor = mockDoctors[0];
    login(doctor);
    navigate('/doctor/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center p-4 pb-24">
      
      {/* Login Card */}
      <div className="w-full max-w-md md:max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
            <span className="text-3xl font-bold text-blue-600">Q</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">QFIT Aura</h1>
          <p className="text-blue-100">Doctor Login</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="doctor@hospital.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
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
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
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

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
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
          <div className="mt-6 p-3 bg-blue-50 rounded-lg">
            <p className="text-xs font-medium text-blue-800">Demo Credentials</p>
            <p className="text-xs text-blue-700">Email: sarah.johnson@hospital.com</p>
            <p className="text-xs text-blue-700">Password: password123</p>
          </div>
        </div>
      </div>

      {/* ✅ FIXED BOTTOM SWITCH BAR */}
      <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur border-t border-gray-200 px-4 py-3 z-50">
        <p className="text-center text-sm text-gray-700">
          Are you a Patient?{' '}
          <button
            onClick={() => navigate('/patient/login')}
            className="font-semibold text-blue-600 hover:underline"
          >
            Switch to Patient Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default DoctorLogin;
