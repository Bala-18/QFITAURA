import { useState } from 'react';
import { AlertTriangle, Send } from 'lucide-react';
import Layout from '../../components/Layout';
import toast from 'react-hot-toast';

const SideEffectsReport = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [severity, setSeverity] = useState<{ [key: string]: 'mild' | 'moderate' | 'severe' }>({});
  const [notes, setNotes] = useState('');

  const symptoms = [
    'Nausea',
    'Vomiting',
    'Headache',
    'Dizziness',
    'Fatigue',
    'Joint Pain',
    'Vision Changes',
    'Skin Rash',
    'Fever',
    'Other',
  ];

  const toggleSymptom = (symptom: string) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
      const newSeverity = { ...severity };
      delete newSeverity[symptom];
      setSeverity(newSeverity);
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
      setSeverity({ ...severity, [symptom]: 'mild' });
    }
  };

  const handleSubmit = () => {
    if (selectedSymptoms.length === 0) {
      toast.error('Please select at least one symptom');
      return;
    }
    toast.success('Side effects reported successfully! Your doctor will be notified.');
    setSelectedSymptoms([]);
    setSeverity({});
    setNotes('');
  };

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Warning Banner */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Important</h3>
              <p className="text-sm text-red-700">
                If you experience severe side effects or have difficulty breathing, seek immediate medical attention.
              </p>
            </div>
          </div>
        </div>

        <h1 className="text-xl font-bold text-gray-900">Report Side Effects</h1>

        {/* Symptoms List */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Select Symptoms</h2>
          <div className="space-y-2">
            {symptoms.map((symptom) => {
              const isSelected = selectedSymptoms.includes(symptom);
              return (
                <div key={symptom}>
                  <button
                    onClick={() => toggleSymptom(symptom)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-colors ${
                      isSelected
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <span className={`font-medium ${isSelected ? 'text-green-900' : 'text-gray-900'}`}>
                      {symptom}
                    </span>
                    {isSelected && (
                      <span className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-sm">
                        ✓
                      </span>
                    )}
                  </button>
                  {isSelected && (
                    <div className="mt-2 ml-4">
                      <p className="text-sm text-gray-600 mb-2">Severity:</p>
                      <div className="flex gap-2">
                        {(['mild', 'moderate', 'severe'] as const).map((level) => (
                          <button
                            key={level}
                            onClick={() => setSeverity({ ...severity, [symptom]: level })}
                            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                              severity[symptom] === level
                                ? level === 'mild'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : level === 'moderate'
                                  ? 'bg-orange-100 text-orange-800'
                                  : 'bg-red-100 text-red-800'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {level.charAt(0).toUpperCase() + level.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Additional Notes</h2>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Describe your symptoms in detail..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" />
          Submit Report
        </button>
      </div>
    </Layout>
  );
};

export default SideEffectsReport;

