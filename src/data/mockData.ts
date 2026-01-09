import {
  Doctor,
  Patient,
  DashboardStats,
  
} from '../types';

// Mock Doctors
export const mockDoctors: Doctor[] = [
  {
    id: 'doc1',
    role: 'doctor',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    phone: '+1-555-0101',
    licenseNumber: 'MD-12345',
    specialization: 'Pulmonology',
    hospital: 'City General Hospital',
    createdAt: new Date('2020-01-15'),
  },
  {
    id: 'doc2',
    role: 'doctor',
    name: 'Dr. Michael Chen',
    email: 'michael.chen@hospital.com',
    phone: '+1-555-0102',
    licenseNumber: 'MD-12346',
    specialization: 'Infectious Diseases',
    hospital: 'City General Hospital',
    createdAt: new Date('2019-06-20'),
  },
];

// Mock Patients
export const mockPatients: Patient[] = [
  {
    id: 'pat1',
    role: 'patient',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1-555-1001',
    patientId: 'PAT-2024-001',
    dateOfBirth: new Date('1985-03-15'),
    gender: 'male',
    address: '123 Main St, City, State 12345',
    emergencyContact: {
      name: 'Jane Smith',
      phone: '+1-555-1002',
      relationship: 'Spouse',
    },
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 'pat2',
    role: 'patient',
    name: 'Maria Garcia',
    email: 'maria.garcia@email.com',
    phone: '+1-555-1003',
    patientId: 'PAT-2024-002',
    dateOfBirth: new Date('1992-07-22'),
    gender: 'female',
    address: '456 Oak Ave, City, State 12346',
    emergencyContact: {
      name: 'Carlos Garcia',
      phone: '+1-555-1004',
      relationship: 'Brother',
    },
    createdAt: new Date('2024-01-12'),
  },
  {
    id: 'pat3',
    role: 'patient',
    name: 'David Lee',
    email: 'david.lee@email.com',
    phone: '+1-555-1005',
    patientId: 'PAT-2024-003',
    dateOfBirth: new Date('1978-11-08'),
    gender: 'male',
    address: '789 Pine Rd, City, State 12347',
    emergencyContact: {
      name: 'Lisa Lee',
      phone: '+1-555-1006',
      relationship: 'Wife',
    },
    createdAt: new Date('2024-01-15'),
  },
];

// Mock Test Results
export const mockTestResults: TestResultData[] = [
  {
    id: 'test1',
    patientId: 'pat1',
    patientName: 'John Smith',
    patientAge: 39,
    patientGender: 'male',
    testDate: new Date('2024-01-20T10:30:00'),
    result: 'positive',
    confidence: 94.5,
    priority: 'urgent',
    status: 'completed',
    deviceId: 'DEV-001',
    technician: 'Tech A',
    location: 'Lab A',
    fluorescence: {
      intensity: 1250.5,
      background: 45.2,
      netSignal: 1205.3,
      signalToNoiseRatio: 26.7,
    },
    bacterialLoad: 'HIGH',
    estimatedCFU: 8500,
    clinicalInterpretation:
      'Strong positive result indicating active TB infection. Immediate treatment recommended.',
    qualityControl: {
      positiveControl: true,
      negativeControl: true,
      deviceCalibration: true,
    },
    controls: {
      positive: 1500,
      negative: 50,
      testSample: 1250.5,
    },
  },
  {
    id: 'test2',
    patientId: 'pat2',
    patientName: 'Maria Garcia',
    patientAge: 32,
    patientGender: 'female',
    testDate: new Date('2024-01-20T14:15:00'),
    result: 'negative',
    confidence: 98.2,
    priority: 'normal',
    status: 'reviewed',
    deviceId: 'DEV-001',
    technician: 'Tech B',
    location: 'Lab A',
    fluorescence: {
      intensity: 52.3,
      background: 48.1,
      netSignal: 4.2,
      signalToNoiseRatio: 1.09,
    },
    bacterialLoad: 'LOW',
    estimatedCFU: 0,
    clinicalInterpretation:
      'Negative result. No active TB infection detected.',
    qualityControl: {
      positiveControl: true,
      negativeControl: true,
      deviceCalibration: true,
    },
    controls: {
      positive: 1480,
      negative: 48,
      testSample: 52.3,
    },
  },
];

// Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  testsToday: 12,
  positiveCases: 3,
  pendingReview: 5,
};

export const mockAppointments: Appointment[] = [
  {
    id: 'apt1',
    patientId: 'pat1',
    doctorId: 'doc1',
    doctorName: 'Dr. Sarah Johnson',
    date: new Date('2024-01-25'),
    time: '10:00',
    type: 'in-person',
    status: 'scheduled',
  },
  // ...
];
import type { Medication, MedicationSchedule } from '../types';

/* ================= MEDICATIONS ================= */

export const mockMedications: Medication[] = [
  {
    id: 'med1',
    name: 'Isoniazid',
    dosage: '300mg',
    frequency: 'Once daily',
    duration: 180,
    startDate: new Date('2024-01-21'),
    endDate: new Date('2024-07-20'),
    instructions: 'Take on empty stomach',
    sideEffects: ['Nausea', 'Fatigue'],
  },
];

/* ================= MEDICATION SCHEDULE ================= */

export const mockMedicationSchedules: MedicationSchedule[] = [
  {
    id: 'sched1',
    medicationId: 'med1',
    medicationName: 'Isoniazid',
    dosage: '300mg',
    time: '08:00',
    taken: false,
    missed: false,
  },
];


// Helper functions
export const getTestResultById = (id: string): TestResultData | undefined =>
  mockTestResults.find(test => test.id === id);

export const getPatientById = (id: string): Patient | undefined =>
  mockPatients.find(patient => patient.id === id);

export const getDoctorById = (id: string): Doctor | undefined =>
  mockDoctors.find(doctor => doctor.id === id);

import { TestResultData } from '../types';

export const getTestsByPatientId = (patientId: string): TestResultData[] => {
  return mockTestResults.filter(test => test.patientId === patientId);
};

import type { Appointment } from '../types';

/* ✅ MUST BE EXPORTED */
export const getAppointmentsByPatientId = (
  patientId: string
): Appointment[] => {
  return mockAppointments.filter(
    (apt) => apt.patientId === patientId
  );
};
