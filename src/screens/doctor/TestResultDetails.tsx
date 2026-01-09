import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Share2,
  Repeat,
  Bell,
  User,
  Calendar,
  MapPin,
  Activity,
} from 'lucide-react';
import Layout from '../../components/Layout';
import { getTestResultById, getPatientById } from '../../data/mockData';
import { format } from 'date-fns';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

/* ✅ Strongly typed union */
type BacterialLoad = 'HIGH' | 'MEDIUM' | 'LOW';

const TestResultDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const test = getTestResultById(id || '');
  const patient = test ? getPatientById(test.patientId) : null;

  if (!test || !patient) {
    return (
      <Layout>
        <div className="p-4">
          <p>Test result not found</p>
        </div>
      </Layout>
    );
  }

  /* ✅ Calculate age safely */
  const calculateAge = (dob: Date) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const isPositive = test.result === 'positive';

  /* ✅ Cast once, reuse safely */
  const bacterialLoad = test.bacterialLoad as BacterialLoad;

  const bacterialLoadPercentage: Record<BacterialLoad, number> = {
    HIGH: 85,
    MEDIUM: 55,
    LOW: 25,
  };

  const bacterialLoadColors: Record<BacterialLoad, string> = {
    HIGH: 'bg-red-500',
    MEDIUM: 'bg-yellow-500',
    LOW: 'bg-green-500',
  };

  const chartData = [
    { name: 'Test Sample', value: test.controls.testSample, color: '#3B82F6' },
    { name: 'Positive Control', value: test.controls.positive, color: '#10B981' },
    { name: 'Negative Control', value: test.controls.negative, color: '#6B7280' },
  ];

  return (
    <Layout showBottomNav={false}>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Test Result Details</h1>
        </div>

        {/* Patient Card */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold">{patient.name}</h2>
              <p className="text-sm text-gray-500">
                {patient.patientId} • {calculateAge(patient.dateOfBirth)} years •{' '}
                {patient.gender}
              </p>
              <p className="text-sm text-gray-500">{patient.phone}</p>
            </div>
          </div>
        </div>

        {/* Result Banner */}
        <div
          className={`rounded-xl p-6 text-white ${
            isPositive
              ? 'bg-gradient-to-r from-red-500 to-red-600'
              : 'bg-gradient-to-r from-green-500 to-green-600'
          }`}
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm opacity-90">Test Result</p>
              <h2 className="text-3xl font-bold">
                {test.result.toUpperCase()}
              </h2>
              <p className="text-sm opacity-90">
                Confidence: {test.confidence.toFixed(1)}%
              </p>
            </div>
            <Activity className="w-16 h-16 opacity-20" />
          </div>
        </div>

        {/* Test Information */}
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-gray-400" />
            {format(test.testDate, 'MMMM dd, yyyy • h:mm a')}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Activity className="w-4 h-4 text-gray-400" />
            Device: {test.deviceId}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <User className="w-4 h-4 text-gray-400" />
            Technician: {test.technician}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-gray-400" />
            Location: {test.location}
          </div>
        </div>

        {/* Fluorescence Chart */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bacterial Load */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div
              className={`w-3 h-3 rounded-full ${bacterialLoadColors[bacterialLoad]}`}
            />
            <span className="text-sm text-gray-700">
              {bacterialLoad} • {test.estimatedCFU.toLocaleString()} CFU/mL
            </span>
          </div>

          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${bacterialLoadColors[bacterialLoad]}`}
              style={{
                width: `${bacterialLoadPercentage[bacterialLoad]}%`,
              }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          {isPositive && (
            <button
              onClick={() =>
                navigate(`/doctor/prescribe/${test.patientId}`)
              }
              className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold"
            >
              Prescribe Treatment
            </button>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 border py-3 rounded-xl">
              <Download className="w-5 h-5" /> Download
            </button>
            <button className="flex items-center justify-center gap-2 border py-3 rounded-xl">
              <Share2 className="w-5 h-5" /> Share
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 border py-3 rounded-xl">
              <Repeat className="w-5 h-5" /> Repeat Test
            </button>
            <button className="flex items-center justify-center gap-2 border py-3 rounded-xl">
              <Bell className="w-5 h-5" /> Notify Patient
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TestResultDetails;
