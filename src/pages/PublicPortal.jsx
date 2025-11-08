import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Play, Heart, Share2, Eye, Calendar } from 'lucide-react';

const PublicPortal = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Content' },
    { id: 'articles', label: 'Articles' },
    { id: 'videos', label: 'Videos' },
    { id: 'campaigns', label: 'Campaigns' },
    { id: 'innovations', label: 'Innovations' },
  ];

  const content = [
    {
      id: 1,
      type: 'article',
      title: 'Sustainable Farming Practices for Small Holders',
      description: 'Learn how small-scale farmers can implement sustainable practices to improve crop yields while protecting the environment.',
      author: 'Dr. Sarah Johnson',
      publishDate: '2024-03-15',
      readTime: '5 min read',
      views: 1234,
      likes: 89,
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=250&fit=crop',
      category: 'articles'
    },
    {
      id: 2,
      type: 'video',
      title: 'Modern Irrigation Techniques Explained',
      description: 'A comprehensive video guide to water-efficient irrigation methods for contemporary farming.',
      author: 'Agricultural Institute',
      publishDate: '2024-03-12',
      duration: '12 min',
      views: 2156,
      likes: 156,
      image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=400&h=250&fit=crop',
      category: 'videos'
    },
    {
      id: 3,
      type: 'campaign',
      title: 'Save Our Soil: Awareness Campaign',
      description: 'Join our global initiative to raise awareness about soil conservation and sustainable land management.',
      author: 'Green Earth Foundation',
      publishDate: '2024-03-10',
      participants: '5.2k',
      views: 3421,
      likes: 234,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=250&fit=crop',
      category: 'campaigns'
    },
    {
      id: 4,
      type: 'innovation',
      title: 'Drone Technology in Precision Agriculture',
      description: 'Discover how drone technology is revolutionising modern farming with precision monitoring and automated spraying.',
      author: 'Tech Farm Solutions',
      publishDate: '2024-03-08',
      readTime: '8 min read',
      views: 1876,
      likes: 145,
      image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=250&fit=crop',
      category: 'innovations'
    },
    {
      id: 5,
      type: 'article',
      title: 'Organic Pest Control Methods',
      description: 'Natural and effective ways to control pests without harmful chemicals, protecting both crops and environment.',
      author: 'Emma Green',
      publishDate: '2024-03-05',
      readTime: '6 min read',
      views: 2234,
      likes: 178,
      image: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=400&h=250&fit=crop',
      category: 'articles'
    },
    {
      id: 6,
      type: 'video',
      title: 'Composting for Beginners',
      description: 'Learn the basics of creating nutrient-rich compost for your garden and farm from kitchen and yard waste.',
      author: 'Garden Masters',
      publishDate: '2024-03-02',
      duration: '15 min',
      views: 1567,
      likes: 123,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=250&fit=crop',
      category: 'videos'
    }
  ];

  const filteredContent = activeCategory === 'all' 
    ? content 
    : content.filter(item => item.category === activeCategory);

  const getContentIcon = (type) => {
    switch (type) {
      case 'video':
        return <Play className="h-4 w-4" />;
      case 'campaign':
        return <Heart className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const getContentTypeColor = (type) => {
    switch (type) {
      case 'video':
        return 'bg-red-100 text-red-800';
      case 'campaign':
        return 'bg-purple-100 text-purple-800';
      case 'innovation':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-primary-100 text-primary-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Agricultural Knowledge
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover articles, videos, awareness campaigns, and innovations in sustainable farming practices.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredContent.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getContentTypeColor(item.type)}`}>
                    {getContentIcon(item.type)}
                    <span className="capitalize">{item.type}</span>
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {item.description}
                </p>

                {/* Meta Information */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>By {item.author}</span>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(item.publishDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  {item.readTime && <span>{item.readTime}</span>}
                  {item.duration && <span>{item.duration}</span>}
                  {item.participants && <span>{item.participants} participants</span>}
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-3 w-3" />
                      <span>{item.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-3 w-3" />
                      <span>{item.likes}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-700 transition-colors">
                    {item.type === 'video' ? 'Watch Now' : 
                     item.type === 'campaign' ? 'Join Campaign' : 'Read More'}
                  </button>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                      <Heart className="h-4 w-4 text-gray-500" />
                    </button>
                    <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                      <Share2 className="h-4 w-4 text-gray-500" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12 mb-8">
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors">
            Load More Content
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublicPortal;
