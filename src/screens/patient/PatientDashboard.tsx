import { useState } from 'react';
import {
  Calendar,
  Pill,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import Layout from '../../components/Layout';
import ProgressBar from '../../components/ProgressBar';
import AIChatBox from '../../components/AIChatBox';
import { useAppStore } from '../../store/appStore';
import { mockMedicationSchedules, mockAppointments } from '../../data/mockData';
import { format } from 'date-fns';

const PatientDashboard = () => {
  const { user } = useAppStore();
  const [showAIChat, setShowAIChat] = useState(false);

  const progress = {
    adherenceRate: 95,
    daysCompleted: 5,
    totalDays: 180,
    currentStreak: 5,
  };

  const todayMedications = mockMedicationSchedules.filter(m => !m.taken);
  const upcomingAppointment = mockAppointments.find(a => a.status === 'scheduled');

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-6xl">

        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 text-white">
          <p className="text-green-100 text-sm">Welcome back</p>
          <h2 className="text-2xl font-bold">{user?.name}</h2>
        </div>

        {/* Treatment Progress */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex justify-between mb-2">
            <h3 className="font-semibold">Treatment Progress</h3>
            <span className="text-sm text-gray-500">
              {progress.daysCompleted}/{progress.totalDays} days
            </span>
          </div>

          <ProgressBar
            value={progress.daysCompleted}
            max={progress.totalDays}
            color="green"
          />

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <p className="text-sm text-gray-500">Adherence</p>
              <p className="text-xl font-bold text-green-600">
                {progress.adherenceRate}%
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Streak</p>
              <p className="text-xl font-bold">
                {progress.currentStreak} days
              </p>
            </div>
          </div>
        </div>

        {/* Upcoming Appointment */}
        {upcomingAppointment && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-2">Upcoming Appointment</h3>
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
              <Calendar className="text-green-600" />
              <div className="flex-1">
                <p className="font-medium">
                  {upcomingAppointment.doctorName}
                </p>
                <p className="text-sm text-gray-500">
                  {format(upcomingAppointment.date, 'MMM dd')} • {upcomingAppointment.time}
                </p>
              </div>
              <ChevronRight />
            </div>
          </div>
        )}

        {/* Today’s Medications */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Today’s Medications</h3>
          <div className="space-y-2">
            {todayMedications.slice(0, 3).map(med => (
              <div
                key={med.id}
                className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
              >
                <div className="flex gap-2 items-center">
                  <Pill className="text-green-600" />
                  <div>
                    <p className="font-medium">{med.medicationName}</p>
                    <p className="text-sm text-gray-500">{med.time}</p>
                  </div>
                </div>
                <button className="bg-green-600 text-white px-3 py-1 rounded">
                  Mark Taken
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* AI Assistant */}
        <div className="bg-green-50 border p-4 rounded-xl flex justify-between">
          <div>
            <h3 className="font-semibold">AI Health Assistant</h3>
            <p className="text-sm text-gray-600">
              Ask health questions instantly
            </p>
          </div>
          <button
            onClick={() => setShowAIChat(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Open
          </button>
        </div>
      </div>

      <AIChatBox
        isOpen={showAIChat}
        onClose={() => setShowAIChat(false)}
        role="patient"
      />
    </Layout>
  );
};

export default PatientDashboard;
