import { TrendingDown, Calendar } from 'lucide-react';
import Layout from '../../components/Layout';
import { useAppStore } from '../../store/appStore';
import { format } from 'date-fns';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { mockTestResults } from '../../data/mockData';
import type { TestResultData } from '../../types';

const TestResultsHistory = () => {
  const { user } = useAppStore();

  /* ✅ Filter locally instead of getTestsByPatientId */
  const tests: TestResultData[] = user
    ? mockTestResults.filter(t => t.patientId === user.id)
    : [];

  const sortedTests: TestResultData[] = [...tests].sort(
    (a: TestResultData, b: TestResultData) =>
      new Date(b.testDate).getTime() - new Date(a.testDate).getTime()
  );

  const chartData = sortedTests.map((test: TestResultData) => ({
    date: format(test.testDate, 'MMM dd'),
    cfu: test.estimatedCFU,
  }));

  const latestTest = sortedTests[0];
  const previousTest = sortedTests[1];

  const isImproving =
    latestTest && previousTest
      ? latestTest.estimatedCFU < previousTest.estimatedCFU
      : false;

  return (
    <Layout>
      <div className="p-4 space-y-6">
        <h1 className="text-xl font-bold text-gray-900">Test Results History</h1>

        {/* Latest Result */}
        {latestTest && (
          <div
            className={`rounded-xl p-6 text-white ${
              latestTest.result === 'positive'
                ? 'bg-gradient-to-r from-red-500 to-red-600'
                : 'bg-gradient-to-r from-green-500 to-green-600'
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-sm opacity-90">Latest Test Result</p>
                <h2 className="text-2xl font-bold">
                  {latestTest.result.toUpperCase()}
                </h2>
              </div>

              {isImproving && (
                <div className="text-right">
                  <TrendingDown className="w-8 h-8 mx-auto mb-1" />
                  <p className="text-xs opacity-90">Improving</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs opacity-90">Bacterial Load</p>
                <p className="font-semibold">{latestTest.bacterialLoad}</p>
              </div>
              <div>
                <p className="text-xs opacity-90">CFU/mL</p>
                <p className="font-semibold">
                  {latestTest.estimatedCFU.toLocaleString()}
                </p>
              </div>
            </div>

            <p className="text-xs opacity-90 mt-4">
              {format(latestTest.testDate, 'MMMM dd, yyyy • h:mm a')}
            </p>
          </div>
        )}

        {/* Trend Chart */}
        {chartData.length > 1 && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Bacterial Load Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="cfu"
                  stroke="#10B981"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* History List */}
        <div>
          <h2 className="text-lg font-semibold mb-3">All Test Results</h2>
          <div className="space-y-3">
            {sortedTests.map((test: TestResultData) => (
              <div
                key={test.id}
                className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${
                  test.result === 'positive'
                    ? 'border-red-500'
                    : 'border-green-500'
                }`}
              >
                <div className="flex justify-between mb-2">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      test.result === 'positive'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {test.result.toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-500">
                    {test.confidence.toFixed(1)}%
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  {format(test.testDate, 'MMM dd, yyyy')}
                </div>

                <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t">
                  <div>
                    <p className="text-xs text-gray-500">Bacterial Load</p>
                    <p className="font-semibold">{test.bacterialLoad}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">CFU/mL</p>
                    <p className="font-semibold">
                      {test.estimatedCFU.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TestResultsHistory;
