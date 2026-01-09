import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus } from 'lucide-react';
import Layout from '../../components/Layout';
import { getPatientById } from '../../data/mockData';
import { useState } from 'react';
import toast from 'react-hot-toast';

const TreatmentPrescription = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const navigate = useNavigate();
  const patient = patientId ? getPatientById(patientId) : null;
  const [medications, setMedications] = useState([
    { name: '', dosage: '', frequency: '', duration: '', instructions: '' },
  ]);

  if (!patient) {
    return (
      <Layout>
        <div className="p-4">
          <p>Patient not found</p>
        </div>
      </Layout>
    );
  }

  const handleAddMedication = () => {
    setMedications([...medications, { name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
  };

  const handleMedicationChange = (index: number, field: string, value: string) => {
    const updated = [...medications];
    updated[index] = { ...updated[index], [field]: value };
    setMedications(updated);
  };

  const handleSave = () => {
    toast.success('Treatment plan saved successfully!');
    navigate('/doctor/dashboard');
  };

  return (
    <Layout showBottomNav={false}>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Prescribe Treatment</h1>
        </div>

        {/* Patient Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-2">{patient.name}</h2>
          <p className="text-sm text-gray-500">{patient.patientId}</p>
        </div>

        {/* Medications */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Medications</h3>
            <button
              onClick={handleAddMedication}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Medication
            </button>
          </div>

          {medications.map((med, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm space-y-3">
              <h4 className="font-semibold text-gray-900">Medication {index + 1}</h4>
              <input
                type="text"
                placeholder="Medication name (e.g., Isoniazid)"
                value={med.name}
                onChange={(e) => handleMedicationChange(index, 'name', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Dosage (e.g., 300mg)"
                  value={med.dosage}
                  onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Frequency (e.g., Once daily)"
                  value={med.frequency}
                  onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <input
                type="text"
                placeholder="Duration (e.g., 180 days)"
                value={med.duration}
                onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                placeholder="Instructions (e.g., Take with food)"
                value={med.instructions}
                onChange={(e) => handleMedicationChange(index, 'instructions', e.target.value)}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>

        {/* Additional Instructions */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">Additional Instructions</h3>
          <textarea
            placeholder="Enter any additional instructions or notes..."
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save Treatment Plan
        </button>
      </div>
    </Layout>
  );
};

export default TreatmentPrescription;

