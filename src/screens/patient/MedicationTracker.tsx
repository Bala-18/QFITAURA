import { useState } from 'react';
import { Pill, CheckCircle, Clock, Calendar } from 'lucide-react';
import Layout from '../../components/Layout';
import { mockMedicationSchedules, mockMedications } from '../../data/mockData';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const MedicationTracker = () => {
  const [schedules, setSchedules] = useState(mockMedicationSchedules);

  const handleMarkTaken = (scheduleId: string) => {
    setSchedules((prev) =>
      prev.map((s) =>
        s.id === scheduleId
          ? { ...s, taken: true, takenAt: new Date(), missed: false }
          : s
      )
    );

    toast.success('Medication marked as taken!');
  };

  const todaySchedules = schedules.filter((s) => !s.taken);
  const takenSchedules = schedules.filter((s) => s.taken);

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <h1 className="text-xl font-bold text-gray-900">
          Medication Tracker
        </h1>

        {/* Adherence Stats */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
          <p className="text-green-100 text-sm mb-2">
            Medication Adherence
          </p>
          <p className="text-4xl font-bold mb-1">95%</p>
          <p className="text-green-100 text-sm">5 days streak</p>
        </div>

        {/* Today's Medications */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Today&apos;s Schedule
          </h2>

          <div className="space-y-3">
            {todaySchedules.length > 0 ? (
              todaySchedules.map((schedule) => (
                <div
                  key={schedule.id}
                  className="bg-white rounded-xl p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Pill className="w-6 h-6 text-green-600" />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {schedule.medicationName}
                        </h3>
                        <p className="text-sm text-gray-600 mb-1">
                          {schedule.dosage}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span>{schedule.time}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleMarkTaken(schedule.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                    >
                      Mark Taken
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                <p>All medications taken for today!</p>
              </div>
            )}
          </div>
        </div>

        {/* Taken Medications */}
        {takenSchedules.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Completed Today
            </h2>

            <div className="space-y-3">
              {takenSchedules.map((schedule) => (
                <div
                  key={schedule.id}
                  className="bg-white rounded-xl p-4 shadow-sm opacity-75"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {schedule.medicationName}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Taken at{' '}
                        {schedule.takenAt
                          ? format(schedule.takenAt, 'h:mm a')
                          : schedule.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Medication List */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            All Medications
          </h2>

          <div className="space-y-3">
            {mockMedications.map((med) => (
              <div
                key={med.id}
                className="bg-white rounded-xl p-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Pill className="w-6 h-6 text-green-600" />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {med.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {med.dosage} • {med.frequency}
                    </p>
                    <p className="text-xs text-gray-500 mb-2">
                      {med.instructions}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>
                        {format(med.startDate, 'MMM dd')} –{' '}
                        {format(med.endDate, 'MMM dd, yyyy')}
                      </span>
                    </div>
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

export default MedicationTracker;
