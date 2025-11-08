import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Star, Briefcase, Users, MessageSquare } from 'lucide-react';
import { faker } from '@faker-js/faker';

const ExpertsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('all');

  const expertises = [
    'All Expertise',
    'Soil Science',
    'Organic Farming',
    'Pest Management',
    'Irrigation Systems',
    'Agri-Tech',
    'Crop Science',
    'Livestock Management',
  ];

  const experts = Array.from({ length: 21 }, () => ({
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${faker.string.uuid()}`,
    expertise: faker.helpers.arrayElement(expertises.slice(1)),
    bio: faker.lorem.paragraph({ min: 2, max: 4 }),
    experience: faker.number.int({ min: 5, max: 25 }),
    rating: Number(faker.number.float({ min: 4.0, max: 5.0 }).toFixed(1)),
    reviews: faker.number.int({ min: 20, max: 150 }),
    farmersHelped: faker.number.int({ min: 50, max: 500 }),
    isVerified: faker.datatype.boolean(0.9),
  }));

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expert.expertise.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesExpertise = selectedExpertise === 'All Expertise' || expert.expertise === selectedExpertise;
    
    return matchesSearch && matchesExpertise;
  });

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
            Connect with Agricultural Experts
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find and connect with verified experts to get personalized advice and guidance for your farming needs.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or expertise..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full"
                />
              </div>
            </div>
            <div>
              <select
                value={selectedExpertise}
                onChange={(e) => setSelectedExpertise(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {expertises.map((expertise) => (
                  <option key={expertise} value={expertise}>
                    {expertise}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Experts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExperts.map((expert, index) => (
            <motion.div
              key={expert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm text-center p-8 hover:shadow-lg transition-shadow"
            >
              <img
                src={expert.avatar}
                alt={expert.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary-200"
              />
              <h3 className="text-xl font-semibold text-gray-900">{expert.name}</h3>
              <p className="text-primary-600 font-medium mb-3">{expert.expertise}</p>
              
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span>{expert.rating} ({expert.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Briefcase className="h-4 w-4" />
                  <span>{expert.experience} yrs exp.</span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-6 line-clamp-3">{expert.bio}</p>

              <button className="w-full bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>Connect Now</span>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12 mb-8">
          <button className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-300 transition-colors">
            Load More Experts
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpertsPage;
