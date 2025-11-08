import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, MessageCircle, Calendar, TrendingUp, MapPin, Wheat } from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';
import { useUser } from '../context/UserContext';

const FarmerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { user } = useUser();

  const farmerNavItems = [
    { id: 'overview', label: 'Overview', icon: <TrendingUp className="h-5 w-5" /> },
    { id: 'resources', label: 'Resources', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'connect', label: 'Connect', icon: <Users className="h-5 w-5" /> },
    { id: 'qa', label: 'Q&A Forum', icon: <MessageCircle className="h-5 w-5" /> },
    { id: 'initiatives', label: 'Initiatives', icon: <Calendar className="h-5 w-5" /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <FarmerOverview />;
      case 'resources':
        return <FarmerResources />;
      case 'connect':
        return <FarmerConnect />;
      case 'qa':
        return <FarmerQA />;
      case 'initiatives':
        return <FarmerInitiatives />;
      default:
        return <FarmerOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar 
        navItems={farmerNavItems} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        userRole="farmer"
      />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-4 lg:p-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600 mt-2">Manage your farming activities and connect with the community.</p>
          </motion.div>

          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const FarmerOverview = () => {
  const stats = [
    { label: 'Active Crops', value: '4', icon: <Wheat className="h-6 w-6" />, color: 'text-primary-600' },
    { label: 'Expert Connections', value: '12', icon: <Users className="h-6 w-6" />, color: 'text-blue-600' },
    { label: 'Resources Accessed', value: '28', icon: <BookOpen className="h-6 w-6" />, color: 'text-purple-600' },
    { label: 'Forum Posts', value: '15', icon: <MessageCircle className="h-6 w-6" />, color: 'text-orange-600' },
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
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
              <p className="text-sm text-gray-600">Connected with Expert John Smith</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <p className="text-sm text-gray-600">Downloaded Organic Farming Guide</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              <p className="text-sm text-gray-600">Joined Sustainable Agriculture Initiative</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Alerts</h3>
          <div className="space-y-3">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm font-medium text-yellow-800">Rain Expected Tomorrow</p>
              <p className="text-xs text-yellow-600">Consider postponing irrigation</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm font-medium text-green-800">Ideal Planting Conditions</p>
              <p className="text-xs text-green-600">Next 3 days perfect for seeding</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FarmerResources = () => {
  const resources = [
    {
      title: 'Organic Farming Techniques',
      description: 'Complete guide to sustainable organic farming practices',
      category: 'Guide',
      downloadCount: '1.2k'
    },
    {
      title: 'Government Subsidy Schemes 2024',
      description: 'Latest information on available government support programs',
      category: 'Policy',
      downloadCount: '890'
    },
    {
      title: 'Crop Rotation Best Practices',
      description: 'Maximise soil health and crop yields with proper rotation',
      category: 'Guide',
      downloadCount: '756'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Farming Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <span className="inline-block bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full mb-2">
                {resource.category}
              </span>
              <h3 className="font-medium text-gray-900 mb-2">{resource.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{resource.downloadCount} downloads</span>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  Download
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FarmerConnect = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Connect with Sectors</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
          <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
          <h3 className="font-medium text-gray-900 mb-2">Agricultural Experts</h3>
          <p className="text-sm text-gray-600 mb-4">Get personalised advice from certified experts</p>
          <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
            Connect Now
          </button>
        </div>
        <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
          <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h3 className="font-medium text-gray-900 mb-2">Market & Buyers</h3>
          <p className="text-sm text-gray-600 mb-4">Connect directly with buyers and markets</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Explore Markets
          </button>
        </div>
        <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
          <MapPin className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h3 className="font-medium text-gray-900 mb-2">NGOs & Support</h3>
          <p className="text-sm text-gray-600 mb-4">Access support programs and initiatives</p>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Find Support
          </button>
        </div>
      </div>
    </div>
  );
};

const FarmerQA = () => {
  const questions = [
    {
      title: 'What is the best fertiliser for organic tomatoes?',
      author: 'Sarah Johnson',
      answers: 3,
      time: '2 hours ago'
    },
    {
      title: 'How to manage pests in monsoon season?',
      author: 'Mike Chen',
      answers: 7,
      time: '1 day ago'
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Q&A Forum</h2>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
          Ask Question
        </button>
      </div>
      <div className="space-y-4">
        {questions.map((question, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">{question.title}</h3>
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>by {question.author}</span>
              <span>{question.answers} answers • {question.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FarmerInitiatives = () => {
  const initiatives = [
    {
      title: 'Sustainable Farming Workshop',
      date: 'March 25, 2024',
      type: 'Workshop',
      participants: 45
    },
    {
      title: 'Digital Agriculture Webinar',
      date: 'March 30, 2024',
      type: 'Webinar',
      participants: 120
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Training Programs & Initiatives</h2>
      <div className="space-y-4">
        {initiatives.map((initiative, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center">
            <div>
              <h3 className="font-medium text-gray-900">{initiative.title}</h3>
              <p className="text-sm text-gray-600">{initiative.date} • {initiative.participants} participants</p>
            </div>
            <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full">
              {initiative.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FarmerDashboard;
