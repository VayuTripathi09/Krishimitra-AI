'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Heart, Share2, Send, Filter, Search, Users, Star } from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';

interface CommunityPost {
  id: string;
  author: {
    name: string;
    role: 'FARMER' | 'EXPERT';
    avatar: string;
    verified: boolean;
  };
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  tags: string[];
  isLiked: boolean;
}

const mockPosts: CommunityPost[] = [
  {
    id: '1',
    author: {
      name: 'Rajesh Kumar',
      role: 'FARMER',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      verified: true
    },
    content: 'Just harvested my wheat crop! The new irrigation system really helped increase the yield. Anyone else using drip irrigation? Would love to hear your experiences.',
    images: ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500&h=300&fit=crop'],
    likes: 24,
    comments: 8,
    shares: 3,
    timestamp: '2 hours ago',
    tags: ['wheat', 'irrigation', 'harvest'],
    isLiked: false
  },
  {
    id: '2',
    author: {
      name: 'Dr. Priya Sharma',
      role: 'EXPERT',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      verified: true
    },
    content: 'Important reminder: With the upcoming monsoon season, make sure to check your soil drainage. Poor drainage can lead to root rot in many crops. Here are some tips to improve drainage...',
    likes: 45,
    comments: 12,
    shares: 7,
    timestamp: '4 hours ago',
    tags: ['monsoon', 'drainage', 'soil-health'],
    isLiked: true
  },
  {
    id: '3',
    author: {
      name: 'Vikram Reddy',
      role: 'FARMER',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      verified: false
    },
    content: 'Looking for advice on organic pest control for my tomato plants. The aphids are getting out of hand. Any natural remedies that work well?',
    images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=300&fit=crop'],
    likes: 18,
    comments: 15,
    shares: 2,
    timestamp: '6 hours ago',
    tags: ['tomato', 'pest-control', 'organic'],
    isLiked: false
  },
  {
    id: '4',
    author: {
      name: 'Anita Singh',
      role: 'FARMER',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      verified: true
    },
    content: 'Great success with my organic farming experiment this year! The soil health has improved significantly, and the produce quality is amazing. Happy to share my methods if anyone is interested.',
    likes: 32,
    comments: 20,
    shares: 8,
    timestamp: '1 day ago',
    tags: ['organic-farming', 'soil-health', 'success-story'],
    isLiked: true
  }
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 1000);
  }, []);

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const handleShare = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, shares: post.shares + 1 }
        : post
    ));
  };

  const handleSubmitPost = () => {
    if (!newPost.trim()) return;

    const post: CommunityPost = {
      id: Date.now().toString(),
      author: {
        name: 'You',
        role: 'FARMER',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        verified: true
      },
      content: newPost,
      likes: 0,
      comments: 0,
      shares: 0,
      timestamp: 'Just now',
      tags: selectedTags,
      isLiked: false
    };

    setPosts([post, ...posts]);
    setNewPost('');
    setSelectedTags([]);
  };

  const filteredPosts = posts.filter(post => 
    post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="space-y-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Community</h1>
          <p className="text-gray-600 mt-2">
            Connect with fellow farmers, share experiences, and get expert advice
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search posts, topics, or farmers..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="btn btn-outline flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
          </div>
        </div>

        {/* Create Post */}
        <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Share Your Experience</h3>
          <textarea
            placeholder="What's happening on your farm? Share your experiences, ask questions, or help fellow farmers..."
            className="w-full h-32 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
          />
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Tags:</span>
              <div className="flex flex-wrap gap-2">
                {['wheat', 'rice', 'tomato', 'irrigation', 'pest-control', 'organic'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTags(prev => 
                      prev.includes(tag) 
                        ? prev.filter(t => t !== tag)
                        : [...prev, tag]
                    )}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedTags.includes(tag)
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={handleSubmitPost}
              disabled={!newPost.trim()}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4 mr-2" />
              Post
            </button>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-soft p-6">
              {/* Author Info */}
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-gray-900">{post.author.name}</h4>
                    {post.author.verified && (
                      <Star className="w-4 h-4 text-blue-600" />
                    )}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.author.role === 'EXPERT' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {post.author.role}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{post.timestamp}</p>
                </div>
              </div>

              {/* Content */}
              <div className="mb-4">
                <p className="text-gray-900 leading-relaxed">{post.content}</p>
                {post.images && post.images.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {post.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Post image ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-6">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
                      post.isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </button>
                  <button
                    onClick={() => handleShare(post.id)}
                    className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{post.shares}</span>
                  </button>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Users className="w-4 h-4" />
                  <span>Community</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="btn btn-outline">
            Load More Posts
          </button>
        </div>
      </main>
    </div>
  );
}



