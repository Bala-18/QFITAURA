import { useNavigate } from 'react-router-dom';
import { User, Bell, Shield, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import Layout from '../../components/Layout';
import { useAppStore } from '../../store/appStore';
import toast from 'react-hot-toast';

const DoctorSettings = () => {
  const navigate = useNavigate();
  const { user, logout } = useAppStore();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/doctor/login');
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile', action: () => toast.success('Profile settings coming soon') },
        { icon: Bell, label: 'Notifications', action: () => toast.success('Notification settings coming soon') },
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
        {/* Profile Header */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900">{user?.name}</h2>
              <p className="text-sm text-gray-500">{user?.email}</p>

              {/* ✅ FIXED */}
              {user && 'hospital' in user && typeof user.hospital === 'string' && (
                <p className="text-sm text-gray-500">{user.hospital}</p>
              )}
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        {settingsSections.map(section => (
          <div key={section.title} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50">
              <h3 className="text-sm font-semibold text-gray-700">{section.title}</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {section.items.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-gray-500" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </Layout>
  );
};

export default DoctorSettings;
