import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, Phone, Calendar } from 'lucide-react';
import Layout from '../../components/Layout';
import { mockPatients, getTestsByPatientId } from '../../data/mockData';
import { format } from 'date-fns';

const PatientList = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPatients = mockPatients.filter(
    patient =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.patientId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search patients..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Patient List */}
        <div className="space-y-3">
          {filteredPatients.map(patient => {
            const tests = getTestsByPatientId(patient.id);
            const latestTest = tests[0];
            const age =
              new Date().getFullYear() -
              new Date(patient.dateOfBirth).getFullYear();

            return (
              <div
                key={patient.id}
                className="bg-white rounded-xl p-4 shadow-sm cursor-pointer"
                onClick={() =>
                  latestTest && navigate(`/doctor/test/${latestTest.id}`)
                }
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{patient.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">
                      {patient.patientId} • {age} years • {patient.gender}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {patient.phone}
                      </div>

                      {latestTest && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Last test: {format(latestTest.testDate, 'MMM dd')}
                        </div>
                      )}
                    </div>

                    {latestTest && (
                      <span
                        className={`inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium ${
                          latestTest.result === 'positive'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {latestTest.result.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default PatientList;
