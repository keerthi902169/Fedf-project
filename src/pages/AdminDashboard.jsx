import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, FileText, MessageCircle, BarChart3, Shield, Settings, TrendingUp } from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';
import { useUser } from '../context/UserContext';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { user } = useUser();

  const adminNavItems = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="h-5 w-5" /> },
    { id: 'content', label: 'Content Management', icon: <FileText className="h-5 w-5" /> },
    { id: 'users', label: 'User Management', icon: <Users className="h-5 w-5" /> },
    { id: 'moderation', label: 'Content Moderation', icon: <Shield className="h-5 w-5" /> },
    { id: 'analytics', label: 'Analytics', icon: <TrendingUp className="h-5 w-5" /> },
    { id: 'settings', label: 'Platform Settings', icon: <Settings className="h-5 w-5" /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <AdminOverview />;
      case 'content':
        return <ContentManagement />;
      case 'users':
        return <UserManagement />;
      case 'moderation':
        return <ContentModeration />;
      case 'analytics':
        return <AdminAnalytics />;
      case 'settings':
        return <PlatformSettings />;
      default:
        return <AdminOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar 
        navItems={adminNavItems} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        userRole="admin"
      />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-4 lg:p-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
              Admin Dashboard - {user?.name}
            </h1>
            <p className="text-gray-600 mt-2">Manage platform content, users, and system settings.</p>
          </motion.div>

          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const AdminOverview = () => {
  const stats = [
    { label: 'Total Users', value: '2,457', icon: <Users className="h-6 w-6" />, color: 'text-blue-600', change: '+12%' },
    { label: 'Active Farmers', value: '1,234', icon: <Users className="h-6 w-6" />, color: 'text-primary-600', change: '+8%' },
    { label: 'Expert Contributors', value: '89', icon: <Users className="h-6 w-6" />, color: 'text-purple-600', change: '+15%' },
    { label: 'Published Content', value: '456', icon: <FileText className="h-6 w-6" />, color: 'text-orange-600', change: '+23%' },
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
                <span className="text-sm text-green-600">{stat.change}</span>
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
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <p className="text-sm text-gray-600">New farmer registration: John Smith</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <p className="text-sm text-gray-600">Content published: Organic Farming Guide</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              <p className="text-sm text-gray-600">Expert verification completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Actions</h3>
          <div className="space-y-3">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm font-medium text-yellow-800">3 Expert applications pending review</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm font-medium text-red-800">2 Content items flagged for review</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm font-medium text-blue-800">5 User reports pending investigation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContentManagement = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Content Management</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow text-left">
          <FileText className="h-8 w-8 text-primary-600 mb-2" />
          <h3 className="font-medium text-gray-900">Manage Articles</h3>
          <p className="text-sm text-gray-600">Review and edit published articles</p>
        </button>
        <button className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow text-left">
          <Users className="h-8 w-8 text-blue-600 mb-2" />
          <h3 className="font-medium text-gray-900">Expert Content</h3>
          <p className="text-sm text-gray-600">Manage expert contributions</p>
        </button>
        <button className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow text-left">
          <MessageCircle className="h-8 w-8 text-purple-600 mb-2" />
          <h3 className="font-medium text-gray-900">Forum Posts</h3>
          <p className="text-sm text-gray-600">Monitor community discussions</p>
        </button>
      </div>
    </div>
  );
};

const UserManagement = () => {
  const users = [
    { name: 'John Smith', role: 'Farmer', status: 'Active', joinDate: '2024-01-15' },
    { name: 'Dr. Sarah Wilson', role: 'Expert', status: 'Pending Review', joinDate: '2024-03-20' },
    { name: 'Mike Johnson', role: 'Farmer', status: 'Active', joinDate: '2024-02-10' },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">User Management</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-900">Name</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Role</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Join Date</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index} className="border-b border-gray-100">
                <td className="py-3 px-4 text-gray-900">{user.name}</td>
                <td className="py-3 px-4 text-gray-600">{user.role}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600">{user.joinDate}</td>
                <td className="py-3 px-4">
                  <button className="text-primary-600 hover:text-primary-700 text-sm">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ContentModeration = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Content Moderation</h2>
      <div className="space-y-4">
        <div className="border border-red-200 rounded-lg p-4 bg-red-50">
          <h3 className="font-medium text-red-900 mb-2">Flagged Content</h3>
          <p className="text-sm text-red-700 mb-3">Post about pesticide usage needs review</p>
          <div className="flex space-x-2">
            <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
              Approve
            </button>
            <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
              Remove
            </button>
            <button className="border border-gray-300 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-50">
              Review Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminAnalytics = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Platform Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">User Engagement</h3>
          <p className="text-2xl font-bold text-primary-600">78%</p>
          <p className="text-sm text-gray-600">Monthly active users</p>
        </div>
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">Content Views</h3>
          <p className="text-2xl font-bold text-blue-600">45.2k</p>
          <p className="text-sm text-gray-600">Total resource views</p>
        </div>
      </div>
    </div>
  );
};

const PlatformSettings = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Platform Settings</h2>
      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">General Settings</h3>
          <div className="space-y-2">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" defaultChecked />
              <span className="text-sm text-gray-700">Enable user registrations</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" defaultChecked />
              <span className="text-sm text-gray-700">Require expert verification</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
