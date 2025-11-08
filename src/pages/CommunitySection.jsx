import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ThumbsUp, ThumbsDown, Reply, Search, Filter, Plus, Users, Clock } from 'lucide-react';
import { faker } from '@faker-js/faker';

const CommunitySection = () => {
  const [activeTab, setActiveTab] = useState('discussions');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'discussions', label: 'Discussions', icon: <MessageCircle className="h-4 w-4" /> },
    { id: 'questions', label: 'Q&A', icon: <MessageCircle className="h-4 w-4" /> },
    { id: 'trending', label: 'Trending', icon: <ThumbsUp className="h-4 w-4" /> },
  ];

  // Generate sample forum posts
  const forumPosts = Array.from({ length: 8 }, (_, index) => ({
    id: index + 1,
    title: faker.lorem.sentence({ min: 8, max: 15 }),
    content: faker.lorem.paragraph({ min: 3, max: 6 }),
    author: {
      name: faker.person.fullName(),
      role: faker.helpers.arrayElement(['Farmer', 'Expert', 'Enthusiast']),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${faker.string.uuid()}`
    },
    category: faker.helpers.arrayElement(['Organic Farming', 'Pest Control', 'Irrigation', 'Crop Rotation', 'Soil Health']),
    createdAt: faker.date.recent({ days: 30 }),
    replies: faker.number.int({ min: 0, max: 25 }),
    upvotes: faker.number.int({ min: 0, max: 150 }),
    downvotes: faker.number.int({ min: 0, max: 10 }),
    views: faker.number.int({ min: 50, max: 2000 }),
    isAnswered: faker.datatype.boolean(),
    isPinned: index < 2 ? faker.datatype.boolean() : false,
  }));

  const categories = [
    'All Categories',
    'Organic Farming',
    'Pest Control', 
    'Irrigation',
    'Crop Rotation',
    'Soil Health',
    'Equipment',
    'Market Prices'
  ];

  const getTimeAgo = (date) => {
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `${diffInWeeks}w ago`;
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'Expert':
        return 'bg-purple-100 text-purple-800';
      case 'Farmer':
        return 'bg-primary-100 text-primary-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Community Forum
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with fellow farmers, share experiences, and get answers to your agricultural questions.
          </p>
        </motion.div>

        {/* Action Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search discussions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full sm:w-64"
                />
              </div>

              {/* Category Filter */}
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* New Post Button */}
            <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>New Discussion</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Forum Posts */}
        <div className="space-y-4">
          {forumPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow ${
                post.isPinned ? 'border-l-4 border-primary-600' : ''
              }`}
            >
              <div className="flex items-start space-x-4">
                {/* Avatar */}
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-12 h-12 rounded-full"
                />

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600 cursor-pointer">
                      {post.title}
                    </h3>
                    {post.isPinned && (
                      <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                        Pinned
                      </span>
                    )}
                    {post.isAnswered && activeTab === 'questions' && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        Answered
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {post.content}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-5 h-5 rounded-full"
                        />
                        <span>{post.author.name}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${getRoleColor(post.author.role)}`}>
                          {post.author.role}
                        </span>
                      </div>
                      <span className="text-primary-600 text-xs bg-primary-50 px-2 py-1 rounded-full">
                        {post.category}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{getTimeAgo(post.createdAt)}</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.replies}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{post.upvotes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{post.views}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1 text-gray-500 hover:text-primary-600 transition-colors">
                    <ThumbsUp className="h-4 w-4" />
                    <span className="text-sm">Upvote ({post.upvotes})</span>
                  </button>
                  <button className="flex items-center space-x-1 text-gray-500 hover:text-gray-700 transition-colors">
                    <ThumbsDown className="h-4 w-4" />
                    <span className="text-sm">Downvote</span>
                  </button>
                  <button className="flex items-center space-x-1 text-gray-500 hover:text-primary-600 transition-colors">
                    <Reply className="h-4 w-4" />
                    <span className="text-sm">Reply</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8 mb-8">
          <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors">
            Load More Discussions
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunitySection;
