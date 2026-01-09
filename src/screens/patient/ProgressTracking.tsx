import { Trophy, Target, Award, TrendingUp } from 'lucide-react';
import Layout from '../../components/Layout';
import ProgressBar from '../../components/ProgressBar';

/* ✅ Local milestone type */
type Milestone = {
  id: string;
  title: string;
  description: string;
  achieved: boolean;
  icon: string;
  achievedDate?: Date;
};

const ProgressTracking = () => {
  /* ✅ Local progress object (NO mockData import) */
  const progress: {
    adherenceRate: number;
    daysCompleted: number;
    totalDays: number;
    currentStreak: number;
    longestStreak: number;
    milestones: Milestone[];
  } = {
    adherenceRate: 95,
    daysCompleted: 5,
    totalDays: 180,
    currentStreak: 5,
    longestStreak: 5,
    milestones: [
      {
        id: 'mil1',
        title: 'First Week Complete',
        description: 'Completed first 7 days of treatment',
        achieved: false,
        icon: '🎯',
      },
      {
        id: 'mil2',
        title: 'One Month Strong',
        description: '30 days of consistent medication',
        achieved: false,
        icon: '💪',
      },
      {
        id: 'mil3',
        title: 'Halfway There',
        description: 'Completed 90 days of treatment',
        achieved: false,
        icon: '🏆',
      },
      {
        id: 'mil4',
        title: 'Treatment Complete',
        description: 'Successfully completed full 180-day course',
        achieved: false,
        icon: '🎉',
      },
    ],
  };

  return (
    <Layout>
      <div className="p-4 space-y-6">
        <h1 className="text-xl font-bold text-gray-900">Progress Tracking</h1>

        {/* Overall Progress */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
          <p className="text-green-100 text-sm mb-2">Treatment Progress</p>
          <p className="text-4xl font-bold mb-4">
            {Math.round((progress.daysCompleted / progress.totalDays) * 100)}%
          </p>

          <ProgressBar
            value={progress.daysCompleted}
            max={progress.totalDays}
            color="green"
            showLabel={false}
          />

          <div className="mt-4 flex justify-between text-sm">
            <span>{progress.daysCompleted} days completed</span>
            <span>{progress.totalDays - progress.daysCompleted} days remaining</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <TrendingUp className="w-5 h-5 text-green-600 mb-1" />
            <p className="text-sm text-gray-500">Adherence Rate</p>
            <p className="text-2xl font-bold">{progress.adherenceRate}%</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <Award className="w-5 h-5 text-yellow-600 mb-1" />
            <p className="text-sm text-gray-500">Current Streak</p>
            <p className="text-2xl font-bold">{progress.currentStreak} days</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <Trophy className="w-5 h-5 text-blue-600 mb-1" />
            <p className="text-sm text-gray-500">Longest Streak</p>
            <p className="text-2xl font-bold">{progress.longestStreak} days</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <Target className="w-5 h-5 text-purple-600 mb-1" />
            <p className="text-sm text-gray-500">Days Completed</p>
            <p className="text-2xl font-bold">{progress.daysCompleted}</p>
          </div>
        </div>

        {/* Milestones */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Milestones</h2>
          <div className="space-y-3">
            {progress.milestones.map((milestone: Milestone) => (
              <div
                key={milestone.id}
                className={`bg-white rounded-xl p-4 shadow-sm ${
                  milestone.achieved ? 'border-2 border-green-500' : ''
                }`}
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 flex items-center justify-center text-2xl bg-gray-100 rounded-lg">
                    {milestone.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold">{milestone.title}</h3>
                    <p className="text-sm text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Motivation */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 text-center">
          💪 Keep going! Every day brings you closer to recovery.
        </div>
      </div>
    </Layout>
  );
};

export default ProgressTracking;
