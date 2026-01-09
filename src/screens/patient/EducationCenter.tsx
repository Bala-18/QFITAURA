import { Book, Video, FileText, HelpCircle, Play, ChevronRight } from 'lucide-react';
import Layout from '../../components/Layout';
import { useState } from 'react';

const EducationCenter = () => {
  const [activeTab, setActiveTab] = useState<'articles' | 'videos' | 'faq'>('articles');

  const articles = [
    {
      id: 1,
      title: 'Understanding Tuberculosis',
      description: 'Learn about TB causes, symptoms, and treatment',
      category: 'Basics',
    },
    {
      id: 2,
      title: 'Medication Adherence Tips',
      description: 'How to stay on track with your treatment',
      category: 'Treatment',
    },
    {
      id: 3,
      title: 'Managing Side Effects',
      description: 'Common side effects and how to handle them',
      category: 'Health',
    },
  ];

  const videos = [
    {
      id: 1,
      title: 'TB Treatment Overview',
      duration: '5:30',
      thumbnail: '🎥',
    },
    {
      id: 2,
      title: 'Medication Guide',
      duration: '8:15',
      thumbnail: '🎥',
    },
    {
      id: 3,
      title: 'Living with TB',
      duration: '12:00',
      thumbnail: '🎥',
    },
  ];

  const faqs = [
    {
      id: 1,
      question: 'How long does TB treatment take?',
      answer: 'Standard TB treatment typically takes 6 months, but can vary based on individual cases.',
    },
    {
      id: 2,
      question: 'Can I skip a dose if I feel better?',
      answer: 'No, it is crucial to complete the full course of treatment even if you feel better.',
    },
    {
      id: 3,
      question: 'What should I do if I miss a dose?',
      answer: 'Take it as soon as you remember, but never double up on doses.',
    },
  ];

  return (
    <Layout>
      <div className="p-4 space-y-6">
        <h1 className="text-xl font-bold text-gray-900">Education Center</h1>

        {/* Tabs */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          {[
            { id: 'articles', label: 'Articles', icon: FileText },
            { id: 'videos', label: 'Videos', icon: Video },
            { id: 'faq', label: 'FAQ', icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-green-600 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Articles */}
        {activeTab === 'articles' && (
          <div className="space-y-3">
            {articles.map((article) => (
              <div key={article.id} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Book className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs text-green-600 font-medium mb-1 block">
                      {article.category}
                    </span>
                    <h3 className="font-semibold text-gray-900 mb-1">{article.title}</h3>
                    <p className="text-sm text-gray-600">{article.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Videos */}
        {activeTab === 'videos' && (
          <div className="space-y-3">
            {videos.map((video) => (
              <div key={video.id} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                    {video.thumbnail}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{video.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Play className="w-4 h-4" />
                      <span>{video.duration}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FAQ */}
        {activeTab === 'faq' && (
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default EducationCenter;

