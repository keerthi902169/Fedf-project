import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Download, FileText, Video, BookOpen, Star, Calendar, Users } from 'lucide-react';
import { faker } from '@faker-js/faker';

const ResourceLibrary = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'organic', label: 'Organic Farming' },
    { id: 'irrigation', label: 'Irrigation Systems' },
    { id: 'pest-control', label: 'Pest Control' },
    { id: 'soil-health', label: 'Soil Health' },
    { id: 'crop-rotation', label: 'Crop Rotation' },
    { id: 'equipment', label: 'Farm Equipment' },
    { id: 'policy', label: 'Policies & Schemes' },
  ];

  const resourceTypes = [
    { id: 'all', label: 'All Types' },
    { id: 'guide', label: 'Guides' },
    { id: 'policy', label: 'Policies' },
    { id: 'video', label: 'Videos' },
    { id: 'research', label: 'Research Papers' },
    { id: 'toolkit', label: 'Toolkits' },
  ];

  const sortOptions = [
    { id: 'recent', label: 'Most Recent' },
    { id: 'popular', label: 'Most Popular' },
    { id: 'downloads', label: 'Most Downloaded' },
    { id: 'rating', label: 'Highest Rated' },
  ];

  // Generate sample resources
  const resources = Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    title: faker.lorem.sentence({ min: 5, max: 10 }),
    description: faker.lorem.paragraph({ min: 2, max: 4 }),
    type: faker.helpers.arrayElement(['guide', 'policy', 'video', 'research', 'toolkit']),
    category: faker.helpers.arrayElement(['organic', 'irrigation', 'pest-control', 'soil-health', 'crop-rotation', 'equipment', 'policy']),
    author: faker.person.fullName(),
    organisation: faker.company.name(),
    publishDate: faker.date.recent({ days: 365 }),
    downloadCount: faker.number.int({ min: 50, max: 5000 }),
    rating: Number(faker.number.float({ min: 3.5, max: 5.0 }).toFixed(1)),
    reviewCount: faker.number.int({ min: 10, max: 200 }),
    fileSize: `${faker.number.float({ min: 0.5, max: 50.0 }).toFixed(1)} MB`,
    duration: faker.helpers.arrayElement(['5 min read', '12 min video', '8 min read', '45 min video', '3 min read']),
    isFree: faker.datatype.boolean(0.8), // 80% are free
    tags: faker.helpers.arrayElements(['Beginner-Friendly', 'Advanced', 'Practical', 'Research-Based', 'Government', 'Expert-Reviewed'], { min: 1, max: 3 }),
  }));

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return <Video className="h-5 w-5" />;
      case 'research':
        return <BookOpen className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'video':
        return 'bg-red-100 text-red-800';
      case 'policy':
        return 'bg-blue-100 text-blue-800';
      case 'research':
        return 'bg-purple-100 text-purple-800';
      case 'toolkit':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-primary-100 text-primary-800';
    }
  };

  const getCategoryLabel = (categoryId) => {
    return categories.find(cat => cat.id === categoryId)?.label || categoryId;
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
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
            Resource Library
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover comprehensive farming guides, government policies, research papers, and educational materials.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {resourceTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sort Options */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Found {filteredResources.length} resources
            </p>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                      {getTypeIcon(resource.type)}
                    </div>
                    <div>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(resource.type)}`}>
                        {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                      </span>
                    </div>
                  </div>
                  {!resource.isFree && (
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                      Premium
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {resource.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                  {resource.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {resource.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Category */}
                <span className="text-primary-600 text-xs bg-primary-50 px-2 py-1 rounded-full">
                  {getCategoryLabel(resource.category)}
                </span>
              </div>

              {/* Meta Information */}
              <div className="px-6 pb-4">
                <div className="text-xs text-gray-500 space-y-1">
                  <div className="flex items-center justify-between">
                    <span>By {resource.author}</span>
                    <span>{resource.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{resource.organisation}</span>
                    <span>{resource.fileSize}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(resource.publishDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 text-yellow-500" />
                      <span>{resource.rating} ({resource.reviewCount})</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Download className="h-3 w-3" />
                    <span>{resource.downloadCount.toLocaleString()} downloads</span>
                  </div>
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-700 transition-colors flex items-center space-x-1">
                    <Download className="h-4 w-4" />
                    <span>{resource.isFree ? 'Download' : 'Purchase'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12 mb-8">
          <button className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-300 transition-colors">
            Load More Resources
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourceLibrary;
