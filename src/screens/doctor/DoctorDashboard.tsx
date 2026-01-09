import { useState } from 'react';
import { Search, TestTube, AlertCircle, Clock, RefreshCw, MessageCircle } from 'lucide-react';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import TestResultCard from '../../components/TestResultCard';
import AIChatBox from '../../components/AIChatBox';
import { useAppStore } from '../../store/appStore';
import { mockTestResults, mockDashboardStats } from '../../data/mockData';
import { format } from 'date-fns';

const DoctorDashboard = () => {
  const { user } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);

  const doctorName = user?.name.split(' ')[1] || 'Doctor';
  const currentDate = format(new Date(), 'EEEE, MMMM dd, yyyy');

  const filteredTests = mockTestResults.filter(
    (test) =>
      test.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.patientId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 text-white">
          <p className="text-blue-100 text-sm mb-1">Good Morning</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Dr. {doctorName}</h2>
          <p className="text-blue-100 text-sm md:text-base">{currentDate}</p>
        </div>

        {/* Search */}
        <div className="relative max-w-2xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patients or tests..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 lg:gap-6 max-w-4xl">
          <StatCard icon={TestTube} label="Tests Today" value={mockDashboardStats.testsToday} color="blue" />
          <StatCard icon={AlertCircle} label="Positive Cases" value={mockDashboardStats.positiveCases} color="red" />
          <StatCard icon={Clock} label="Pending Review" value={mockDashboardStats.pendingReview} color="yellow" />
        </div>

        {/* Test Results */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-bold">New Test Results</h3>
          <button onClick={handleRefresh} className="p-2 hover:bg-gray-100 rounded-lg">
            <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTests.length > 0 ? (
            filteredTests.map(test => <TestResultCard key={test.id} test={test} />)
          ) : (
            <div className="col-span-full text-center text-gray-500">No test results found</div>
          )}
        </div>

        {/* AI Assistant */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold">AI Medical Assistant</h3>
              <p className="text-sm text-gray-600">Get help with test analysis and patient care</p>
            </div>
            <button
              onClick={() => setShowAIChat(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Open AI Chat
            </button>
          </div>
        </div>
      </div>

      <AIChatBox
        isOpen={showAIChat}
        onClose={() => setShowAIChat(false)}
        role="doctor"
      />
    </Layout>
  );
};

export default DoctorDashboard;
