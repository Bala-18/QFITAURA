import { useState } from 'react';
import { Download, TrendingUp, BarChart3 } from 'lucide-react';
import Layout from '../../components/Layout';
import { mockTestResults } from '../../data/mockData';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { format, subDays } from 'date-fns';

const DoctorReports = () => {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');

  const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;

  const testTrendData = Array.from({ length: days }, (_, i) => ({
    date: format(subDays(new Date(), days - i - 1), 'MMM dd'),
    tests: Math.floor(Math.random() * 10) + 5,
    positive: Math.floor(Math.random() * 3),
  }));

  const bacterialLoadData = [
    { name: 'HIGH', value: mockTestResults.filter(t => t.bacterialLoad === 'HIGH').length },
    { name: 'MEDIUM', value: mockTestResults.filter(t => t.bacterialLoad === 'MEDIUM').length },
    { name: 'LOW', value: mockTestResults.filter(t => t.bacterialLoad === 'LOW').length },
  ];

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Reports & Analytics</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        {/* Date Range */}
        <div className="flex gap-2">
          {(['7d', '30d', '90d'] as const).map(range => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                dateRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>

        {/* Test Trends */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Testing Trends</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={testTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="tests" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="positive" stroke="#EF4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bacterial Load */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Bacterial Load Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={bacterialLoadData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Total Tests</p>
            <p className="text-2xl font-bold">{mockTestResults.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Positive Rate</p>
            <p className="text-2xl font-bold text-red-600">
              {(
                (mockTestResults.filter(t => t.result === 'positive').length /
                  mockTestResults.length) *
                100
              ).toFixed(1)}
              %
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DoctorReports;
