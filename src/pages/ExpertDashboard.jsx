import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, MessageCircle, Edit3, TrendingUp, Award, HelpCircle } from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';
import { useUser } from '../context/UserContext';

const ExpertDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { user } = useUser();

  const expertNavItems = [
    { id: 'overview', label: 'Overview', icon: <TrendingUp className="h-5 w-5" /> },
    { id: 'guidance', label: 'Provide Guidance', icon: <HelpCircle className="h-5 w-5" /> },
    { id: 'content', label: 'Content Creation', icon: <Edit3 className="h-5 w-5" /> },
    { id: 'support', label: 'Support Farmers', icon: <Users className="h-5 w-5" /> },
    { id: 'qa', label: 'Q&A Forum', icon: <MessageCircle className="h-5 w-5" /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <ExpertOverview />;
      case 'guidance':
        return <ExpertGuidance />;
      case 'content':
        return <ExpertContent />;
      case 'support':
        return <ExpertSupport />;
      case 'qa':
        return <ExpertQA />;
      default:
        return <ExpertOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar 
        navItems={expertNavItems} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        userRole="expert"
      />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-4 lg:p-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
              Expert Dashboard - {user?.name}
            </h1>
            <p className="text-gray-600 mt-2">Share your expertise and support the farming community.</p>
          </motion.div>

          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const ExpertOverview = () => {
  const stats = [
    { label: 'Questions Answered', value: '156', icon: <MessageCircle className="h-6 w-6" />, color: 'text-blue-600' },
    { label: 'Content Published', value: '23', icon: <BookOpen className="h-6 w-6" />, color: 'text-purple-600' },
    { label: 'Farmers Helped', value: '89', icon: <Users className="h-6 w-6" />, color: 'text-primary-600' },
    { label: 'Recognition Points', value: '2.4k', icon: <Award className="h-6 w-6" />, color: 'text-orange-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Q&A Activity</h3>
          <div className="space-y-3">
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="text-sm font-medium text-gray-900">Pest Management Query</p>
              <p className="text-xs text-gray-600">Answered 2 hours ago</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <p className="text-sm font-medium text-gray-900">Organic Fertiliser Advice</p>
              <p className="text-xs text-gray-600">Answered 5 hours ago</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <p className="text-sm font-medium text-gray-900">Crop Rotation Planning</p>
              <p className="text-xs text-gray-600">Answered yesterday</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Performance</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Sustainable Farming Guide</span>
              <span className="text-sm font-medium text-gray-900">1.2k views</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Irrigation Best Practices</span>
              <span className="text-sm font-medium text-gray-900">890 views</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Soil Health Management</span>
              <span className="text-sm font-medium text-gray-900">756 views</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ExpertGuidance = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Provide Guidance</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">Live Chat Support</h3>
          <p className="text-sm text-gray-600 mb-4">Provide real-time assistance to farmers</p>
          <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
            Start Live Chat
          </button>
        </div>
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">Schedule Consultation</h3>
          <p className="text-sm text-gray-600 mb-4">Book one-on-one sessions with farmers</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Manage Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

const ExpertContent = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Content</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow text-left">
            <BookOpen className="h-8 w-8 text-primary-600 mb-2" />
            <h3 className="font-medium text-gray-900">Write Article</h3>
            <p className="text-sm text-gray-600">Create educational blog posts</p>
          </button>
          <button className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow text-left">
            <Edit3 className="h-8 w-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">Create Tutorial</h3>
            <p className="text-sm text-gray-600">Step-by-step farming guides</p>
          </button>
          <button className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow text-left">
            <MessageCircle className="h-8 w-8 text-purple-600 mb-2" />
            <h3 className="font-medium text-gray-900">Record Video</h3>
            <p className="text-sm text-gray-600">Share video explanations</p>
          </button>
        </div>
      </div>
    </div>
  );
};

const ExpertSupport = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Support Farmers</h2>
      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">Crop Advisory Services</h3>
          <p className="text-sm text-gray-600 mb-3">Provide seasonal crop advice and recommendations</p>
          <div className="flex space-x-2">
            <button className="bg-primary-600 text-white px-3 py-1 rounded text-sm hover:bg-primary-700">
              Start Advisory
            </button>
            <button className="border border-gray-300 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-50">
              View Requests
            </button>
          </div>
        </div>
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">Seasonal Tips</h3>
          <p className="text-sm text-gray-600 mb-3">Share seasonal farming tips and weather-based advice</p>
          <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
            Create Seasonal Tip
          </button>
        </div>
      </div>
    </div>
  );
};

const ExpertQA = () => {
  const pendingQuestions = [
    {
      title: 'How to control aphids in organic farming?',
      author: 'John Farmer',
      time: '2 hours ago',
      urgency: 'high'
    },
    {
      title: 'Best time for wheat harvesting in northern regions?',
      author: 'Sarah Miller',
      time: '5 hours ago',
      urgency: 'medium'
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Q&A Forum - Expert View</h2>
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Pending Questions</h3>
        {pendingQuestions.map((question, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-1">{question.title}</h4>
                <p className="text-sm text-gray-600">Asked by {question.author} • {question.time}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  question.urgency === 'high' ? 'bg-red-100 text-red-800' :
                  question.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {question.urgency} priority
                </span>
                <button className="bg-primary-600 text-white px-3 py-1 rounded text-sm hover:bg-primary-700">
                  Answer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpertDashboard;
