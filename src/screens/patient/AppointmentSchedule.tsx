import { useState } from 'react';
import {
  Calendar,
  Clock,
  Video,
  Phone,
  MapPin,
  Plus,
  CheckCircle,
} from 'lucide-react';
import Layout from '../../components/Layout';
import { getAppointmentsByPatientId } from '../../data/mockData';
import { useAppStore } from '../../store/appStore';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import type { Appointment } from '../../types';

/* ✅ Strict appointment type */
type AppointmentType = 'in-person' | 'video' | 'phone';

const AppointmentSchedule = () => {
  const { user } = useAppStore();
  const [showBookForm, setShowBookForm] = useState(false);

  const appointments: Appointment[] = user
    ? getAppointmentsByPatientId(user.id)
    : [];

  const now = new Date();

  const upcomingAppointments = appointments.filter(
    (a) => a.status === 'scheduled' && new Date(a.date) >= now
  );

  const pastAppointments = appointments.filter(
    (a) => a.status === 'completed' || new Date(a.date) < now
  );

  /* ✅ Typed icon resolver */
  const getTypeIcon = (type: AppointmentType) => {
    switch (type) {
      case 'video':
        return Video;
      case 'phone':
        return Phone;
      default:
        return MapPin;
    }
  };

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Appointments</h1>
          <button
            onClick={() => setShowBookForm((v) => !v)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Plus className="w-4 h-4" />
            Book
          </button>
        </div>

        {/* Book Appointment */}
        {showBookForm && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-4">Book New Appointment</h3>

            <div className="space-y-3">
              <select className="w-full px-4 py-2 border rounded-lg">
                <option>Select Doctor</option>
                <option>Dr. Sarah Johnson</option>
                <option>Dr. Michael Chen</option>
              </select>

              <input
                type="date"
                className="w-full px-4 py-2 border rounded-lg"
              />

              <input
                type="time"
                className="w-full px-4 py-2 border rounded-lg"
              />

              <select className="w-full px-4 py-2 border rounded-lg">
                <option value="">Select Type</option>
                <option value="in-person">In-Person</option>
                <option value="video">Video Call</option>
                <option value="phone">Phone Call</option>
              </select>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    toast.success('Appointment booked successfully!');
                    setShowBookForm(false);
                  }}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg"
                >
                  Book Appointment
                </button>

                <button
                  onClick={() => setShowBookForm(false)}
                  className="flex-1 bg-gray-200 py-2 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming */}
        {upcomingAppointments.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-3">Upcoming</h2>
            <div className="space-y-3">
              {upcomingAppointments.map((apt) => {
                const Icon = getTypeIcon(apt.type as AppointmentType);

                return (
                  <div key={apt.id} className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-green-600" />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold">{apt.doctorName}</h3>

                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(apt.date), 'MMM dd, yyyy')}
                          <Clock className="w-4 h-4 ml-2" />
                          {apt.time}
                        </div>

                        <span className="inline-block px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                          {apt.type}
                        </span>
                      </div>

                      {apt.type === 'video' && apt.videoLink && (
                        <a
                          href={apt.videoLink}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm"
                        >
                          Join
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Past */}
        {pastAppointments.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-3">Past Appointments</h2>
            <div className="space-y-3">
              {pastAppointments.map((apt) => {
                const Icon = getTypeIcon(apt.type as AppointmentType);

                return (
                  <div
                    key={apt.id}
                    className="bg-white p-4 rounded-xl shadow-sm opacity-75"
                  >
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-gray-600" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{apt.doctorName}</h3>
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(apt.date), 'MMM dd, yyyy')}
                          <Clock className="w-4 h-4 ml-2" />
                          {apt.time}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty */}
        {appointments.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p>No appointments scheduled</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AppointmentSchedule;
