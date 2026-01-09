import { useNavigate } from 'react-router-dom';
import { AlertCircle, User } from 'lucide-react';
import { TestResultData } from '../types';
import { format } from 'date-fns';

interface TestResultCardProps {
  test: TestResultData;
}

const TestResultCard = ({ test }: TestResultCardProps) => {
  const navigate = useNavigate();
  const isPositive = test.result === 'positive';
  const isUrgent = test.priority === 'urgent';

  return (
    <div
      className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${
        isPositive ? 'border-red-500' : 'border-green-500'
      } ${isUrgent ? 'ring-2 ring-red-200' : ''}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-4 h-4 text-gray-500" />
            <h3 className="font-semibold text-gray-900">{test.patientName}</h3>
            <span className="text-sm text-gray-500">
              ({test.patientAge} yrs)
            </span>
          </div>
          <p className="text-xs text-gray-500">
            {format(test.testDate, 'MMM dd, yyyy • h:mm a')}
          </p>
        </div>

        {isUrgent && (
          <div className="flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
            <AlertCircle className="w-3 h-3" />
            URGENT
          </div>
        )}
      </div>

      {/* Result Badge */}
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isPositive
              ? 'bg-red-100 text-red-700'
              : 'bg-green-100 text-green-700'
          }`}
        >
          {test.result.toUpperCase()}
        </div>
        <span className="text-sm text-gray-600">
          {test.confidence.toFixed(1)}% confidence
        </span>
      </div>

      {/* Mini Graph Preview */}
      <div className="flex items-end gap-2 h-12 mb-3 bg-gray-50 rounded p-2">
        <div className="flex-1 flex flex-col items-center">
          <div className="text-xs text-gray-500 mb-1">Test</div>
          <div
            className="w-full bg-blue-500 rounded-t"
            style={{ height: `${(test.controls.testSample / 1500) * 100}%` }}
          />
        </div>
        <div className="flex-1 flex flex-col items-center">
          <div className="text-xs text-gray-500 mb-1">Pos Ctrl</div>
          <div
            className="w-full bg-green-500 rounded-t"
            style={{ height: `${(test.controls.positive / 1500) * 100}%` }}
          />
        </div>
        <div className="flex-1 flex flex-col items-center">
          <div className="text-xs text-gray-500 mb-1">Neg Ctrl</div>
          <div
            className="w-full bg-gray-400 rounded-t"
            style={{ height: `${(test.controls.negative / 1500) * 100}%` }}
          />
        </div>
      </div>

      {/* Bacterial Load */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-600">Bacterial Load:</span>
        <span
          className={`text-sm font-semibold ${
            test.bacterialLoad === 'HIGH'
              ? 'text-red-600'
              : test.bacterialLoad === 'MEDIUM'
              ? 'text-yellow-600'
              : 'text-green-600'
          }`}
        >
          {test.bacterialLoad}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/doctor/test/${test.id}`)}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          View Details
        </button>

        {isPositive && (
          <button
            onClick={() => navigate(`/doctor/prescribe/${test.patientId}`)}
            className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
          >
            Prescribe
          </button>
        )}
      </div>
    </div>
  );
};

export default TestResultCard;
