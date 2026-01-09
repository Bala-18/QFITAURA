import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAppStore } from './store/appStore';
import Navbar from './components/Navbar';

// Doctor App Screens
import DoctorSplash from './screens/doctor/DoctorSplash';
import DoctorLogin from './screens/doctor/DoctorLogin';
import DoctorDashboard from './screens/doctor/DoctorDashboard';
import TestResultDetails from './screens/doctor/TestResultDetails';
import TreatmentPrescription from './screens/doctor/TreatmentPrescription';
import PatientList from './screens/doctor/PatientList';
import DeviceConnection from './screens/doctor/DeviceConnection';
import DoctorReports from './screens/doctor/DoctorReports';
import DoctorSettings from './screens/doctor/DoctorSettings';

// Patient App Screens
import PatientSplash from './screens/patient/PatientSplash';
import PatientLogin from './screens/patient/PatientLogin';
import PatientDashboard from './screens/patient/PatientDashboard';
import MedicationTracker from './screens/patient/MedicationTracker';
import TestResultsHistory from './screens/patient/TestResultsHistory';
import AppointmentSchedule from './screens/patient/AppointmentSchedule';
import ProgressTracking from './screens/patient/ProgressTracking';
import EducationCenter from './screens/patient/EducationCenter';
import SideEffectsReport from './screens/patient/SideEffectsReport';
import ChatWithDoctor from './screens/patient/ChatWithDoctor';
import PatientSettings from './screens/patient/PatientSettings';

// Protected Route
const ProtectedRoute = ({
  children,
  requiredRole,
}: {
  children: React.ReactNode;
  requiredRole: 'doctor' | 'patient';
}) => {
  const { user, isAuthenticated } = useAppStore();

  if (!isAuthenticated) {
    return <Navigate to={requiredRole === 'doctor' ? '/doctor/login' : '/patient/login'} />;
  }

  if (user?.role !== requiredRole) {
    return <Navigate to={requiredRole === 'doctor' ? '/doctor/login' : '/patient/login'} />;
  }

  return <>{children}</>;
};

// Layout with Navbar (FIX FOR MOBILE MENU)
const Layout = () => (
  <>
    <Navbar />
    <main className="pt-20">
      <Outlet />
    </main>
  </>
);

function App() {
  const { user, isAuthenticated } = useAppStore();

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/doctor/splash" element={<DoctorSplash />} />
          <Route path="/doctor/login" element={<DoctorLogin />} />
          <Route path="/patient/splash" element={<PatientSplash />} />
          <Route path="/patient/login" element={<PatientLogin />} />

          {/* Doctor Protected Routes */}
          <Route element={<Layout />}>
            <Route
              path="/doctor/dashboard"
              element={
                <ProtectedRoute requiredRole="doctor">
                  <DoctorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/test/:id"
              element={
                <ProtectedRoute requiredRole="doctor">
                  <TestResultDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/prescribe/:patientId"
              element={
                <ProtectedRoute requiredRole="doctor">
                  <TreatmentPrescription />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/patients"
              element={
                <ProtectedRoute requiredRole="doctor">
                  <PatientList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/devices"
              element={
                <ProtectedRoute requiredRole="doctor">
                  <DeviceConnection />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/reports"
              element={
                <ProtectedRoute requiredRole="doctor">
                  <DoctorReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/settings"
              element={
                <ProtectedRoute requiredRole="doctor">
                  <DoctorSettings />
                </ProtectedRoute>
              }
            />

            {/* Patient Protected Routes */}
            <Route
              path="/patient/dashboard"
              element={
                <ProtectedRoute requiredRole="patient">
                  <PatientDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/medications"
              element={
                <ProtectedRoute requiredRole="patient">
                  <MedicationTracker />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/test-results"
              element={
                <ProtectedRoute requiredRole="patient">
                  <TestResultsHistory />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/appointments"
              element={
                <ProtectedRoute requiredRole="patient">
                  <AppointmentSchedule />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/progress"
              element={
                <ProtectedRoute requiredRole="patient">
                  <ProgressTracking />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/education"
              element={
                <ProtectedRoute requiredRole="patient">
                  <EducationCenter />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/side-effects"
              element={
                <ProtectedRoute requiredRole="patient">
                  <SideEffectsReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/chat"
              element={
                <ProtectedRoute requiredRole="patient">
                  <ChatWithDoctor />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/settings"
              element={
                <ProtectedRoute requiredRole="patient">
                  <PatientSettings />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Default Redirect */}
          <Route
            path="/"
            element={
              <Navigate
                to={
                  isAuthenticated && user
                    ? user.role === 'doctor'
                      ? '/doctor/dashboard'
                      : '/patient/dashboard'
                    : '/doctor/login'
                }
              />
            }
          />
        </Routes>
      </BrowserRouter>

      <Toaster position="top-center" />
    </>
  );
}

export default App;
