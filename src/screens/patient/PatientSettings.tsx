import { useNavigate } from 'react-router-dom';
import {
  User,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Phone,
  Heart,
} from 'lucide-react';
import Layout from '../../components/Layout';
import { useAppStore } from '../../store/appStore';
import toast from 'react-hot-toast';

const PatientSettings = () => {
  const navigate = useNavigate();
  const { user, logout } = useAppStore();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/patient/login');
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile', action: () => toast.success('Profile settings coming soon') },
        { icon: Bell, label: 'Notifications', action: () => toast.success('Notification settings coming soon') },
        { icon: Phone, label: 'Emergency Contacts', action: () => toast.success('Emergency contacts coming soon') },
      ],
    },
    {
      title: 'Security',
      items: [
        { icon: Shield, label: 'Security & Privacy', action: () => toast.success('Security settings coming soon') },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', action: () => toast.success('Help center coming soon') },
      ],
    },
  ];

  return (
    <Layout>
      <div className="p-4 space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h2 className="font-bold">{user?.name}</h2>
              <p className="text-sm text-gray-500">{user?.email}</p>

              {user?.role === 'patient' && (
                <p className="text-sm text-gray-500">
                  {String((user as any).patientId)}
                </p>
              )}
            </div>
          </div>
        </div>

        {settingsSections.map(section => (
          <div key={section.title} className="bg-white rounded-xl shadow-sm">
            <div className="px-4 py-2 bg-gray-50 font-semibold">
              {section.title}
            </div>
            {section.items.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="w-full flex justify-between px-4 py-3 hover:bg-gray-50"
                >
                  <div className="flex gap-3">
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              );
            })}
          </div>
        ))}

        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-3 rounded-xl flex justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </Layout>
  );
};

export default PatientSettings;
