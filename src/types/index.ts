// User Types
export type UserRole = 'doctor' | 'patient';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  phone?: string;
  profilePhoto?: string;
  createdAt: Date;
}

export interface Doctor extends User {
  role: 'doctor';
  licenseNumber: string;
  specialization: string;
  hospital: string;
}

export interface Patient extends User {
  role: 'patient';
  patientId: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  address?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
}

// Test Result Types
export type TestStatus = 'pending' | 'completed' | 'reviewed';
export type TestResult = 'positive' | 'negative' | 'inconclusive';
export type Priority = 'urgent' | 'normal' | 'low';
export type BacterialLoad = 'HIGH' | 'MEDIUM' | 'LOW';

export interface FluorescenceData {
  intensity: number; // AU
  background: number; // AU
  netSignal: number; // AU
  signalToNoiseRatio: number;
}

export interface TestResultData {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'male' | 'female' | 'other';
  testDate: Date;
  result: TestResult;
  confidence: number; // percentage
  priority: Priority;
  status: TestStatus;
  deviceId: string;
  technician: string;
  location: string;
  fluorescence: FluorescenceData;
  bacterialLoad: BacterialLoad;
  estimatedCFU: number; // CFU/mL
  clinicalInterpretation?: string;
  qualityControl: {
    positiveControl: boolean;
    negativeControl: boolean;
    deviceCalibration: boolean;
  };
  controls: {
    positive: number;
    negative: number;
    testSample: number;
  };
}

// Medication Types
export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: number; // days
  startDate: Date;
  endDate: Date;
  instructions: string;
  sideEffects?: string[];
}

export interface MedicationSchedule {
  id: string;
  medicationId: string;
  medicationName: string;
  time: string; // HH:mm format
  dosage: string;
  taken: boolean;
  takenAt?: Date;
  missed: boolean;
}

export interface TreatmentPlan {
  id: string;
  patientId: string;
  doctorId: string;
  startDate: Date;
  endDate: Date;
  medications: Medication[];
  instructions: string;
  status: 'active' | 'completed' | 'cancelled';
}

// Appointment Types
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: Date;
  time: string;
  type: 'in-person' | 'video' | 'phone';
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  notes?: string;
  videoLink?: string;
}

// Device Types
export interface BluetoothDevice {
  id: string;
  name: string;
  address: string;
  connected: boolean;
  batteryLevel?: number;
  lastCalibration?: Date;
  firmwareVersion?: string;
}

// Statistics Types
export interface DashboardStats {
  testsToday: number;
  positiveCases: number;
  pendingReview: number;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'urgent' | 'success';
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}

// Progress Types
export interface TreatmentProgress {
  patientId: string;
  adherenceRate: number; // percentage
  daysCompleted: number;
  totalDays: number;
  currentStreak: number;
  longestStreak: number;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  achieved: boolean;
}

