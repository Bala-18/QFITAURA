import { ReactNode, useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Users,
  Activity,
  FileText,
  Settings,
  Bell,
  Menu,
  X,
  User,
  Stethoscope,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useClickOutside } from '../utils/useClickOutside';
import AIChatBox from './AIChatBox';
import VoiceAssistant from './VoiceAssistant';

interface LayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
}

const Layout = ({ children, showBottomNav = true }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, setCurrentApp } = useAppStore();

  const [showAppMenu, setShowAppMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);

  const appMenuRef = useRef<HTMLDivElement>(null);
  useClickOutside(appMenuRef, () => setShowAppMenu(false));

  const isDoctor = user?.role === 'doctor';

  const doctorNavItems = [
    { icon: Home, path: '/doctor/dashboard', label: 'Home' },
    { icon: Users, path: '/doctor/patients', label: 'Patients' },
    { icon: Activity, path: '/doctor/devices', label: 'Devices' },
    { icon: FileText, path: '/doctor/reports', label: 'Reports' },
    { icon: Settings, path: '/doctor/settings', label: 'Settings' },
  ];

  const patientNavItems = [
    { icon: Home, path: '/patient/dashboard', label: 'Home' },
    { icon: Activity, path: '/patient/medications', label: 'Medications' },
    { icon: FileText, path: '/patient/test-results', label: 'Results' },
    { icon: Users, path: '/patient/appointments', label: 'Appointments' },
    { icon: Settings, path: '/patient/settings', label: 'Settings' },
  ];

  const navItems = isDoctor ? doctorNavItems : patientNavItems;

  const handleAppSwitch = (targetApp: 'doctor' | 'patient') => {
    setCurrentApp(targetApp);
    setShowAppMenu(false);
    setShowMobileMenu(false);
    navigate(targetApp === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 bg-gradient-to-br ${
                isDoctor ? 'from-blue-600 to-blue-800' : 'from-green-600 to-green-800'
              } rounded-lg flex items-center justify-center`}
            >
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-gray-900">
                QFIT Aura
              </h1>
              <p className="text-xs text-gray-500">
                {isDoctor ? 'Doctor Portal' : 'Patient Portal'}
              </p>
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 md:gap-4 relative">
            {/* App Switcher – Desktop */}
            <div className="hidden md:block relative" ref={appMenuRef}>
              <button
                onClick={() => setShowAppMenu(!showAppMenu)}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {isDoctor ? (
                  <Stethoscope className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {isDoctor ? 'Doctor Mode' : 'Patient Mode'}
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showAppMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-2 z-50">
                  <button
                    onClick={() => handleAppSwitch('doctor')}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
                  >
                    <Stethoscope className="w-5 h-5" />
                    Doctor Portal
                  </button>
                  <button
                    onClick={() => handleAppSwitch('patient')}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
                  >
                    <User className="w-5 h-5" />
                    Patient Portal
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <Bell className="w-5 h-5" />
            </button>

            {/* AI Chat – Desktop */}
            <button
              onClick={() => setShowAIChat(true)}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <MessageCircle className="w-4 h-4" />
              AI Assistant
            </button>

            {/* App Switcher – Mobile */}
            {showMobileMenu && (
              <div className="md:hidden absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border z-50">
                <button
                  onClick={() => handleAppSwitch('doctor')}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
                >
                  <Stethoscope className="w-5 h-5" />
                  Doctor Portal
                </button>
                <button
                  onClick={() => handleAppSwitch('patient')}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
                >
                  <User className="w-5 h-5" />
                  Patient Portal
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex max-w-7xl mx-auto">
        {showBottomNav && (
          <aside className="hidden md:flex md:w-64 md:fixed md:inset-y-0 md:pt-20 bg-white border-r">
            <nav className="px-3 py-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </aside>
        )}

        <main className={`flex-1 ${showBottomNav ? 'md:ml-64' : ''} px-4`}>
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      {showBottomNav && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t">
          <div className="flex justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex flex-col items-center ${
                    isActive ? 'text-blue-600' : 'text-gray-500'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* AI Chat */}
      <AIChatBox
        isOpen={showAIChat}
        onClose={() => setShowAIChat(false)}
        role={isDoctor ? 'doctor' : 'patient'}
      />

      <VoiceAssistant role={isDoctor ? 'doctor' : 'patient'} />

      {/* Floating AI Button – Mobile */}
      {!showAIChat && (
        <button
          onClick={() => setShowAIChat(true)}
          className="md:hidden fixed bottom-24 right-4 w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default Layout;
