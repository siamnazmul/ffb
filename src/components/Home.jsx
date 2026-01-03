import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import PostCard from './PostCard';
import CreatePost from './CreatePost';
import { Card } from './ui/card';
import { FAKE_POSTS } from '../mock';
import { Users, Briefcase, Calendar, Tv } from 'lucide-react';

const Home = ({ onLogout }) => {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('fakebook_user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    // Load posts from localStorage or use default
    const savedPosts = localStorage.getItem('fakebook_posts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      setPosts(FAKE_POSTS);
    }
  }, []);

  const handleNewPost = (newPost) => {
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('fakebook_posts', JSON.stringify(updatedPosts));
  };

  const handleLike = (postId) => {
    const updatedPosts = posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    );
    setPosts(updatedPosts);
    localStorage.setItem('fakebook_posts', JSON.stringify(updatedPosts));
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto py-6 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="hidden lg:block lg:col-span-3">
            <Card className="p-4 space-y-2">
              {user && (
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                  <span className="font-semibold">{user.name}</span>
                </div>
              )}
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                <Users className="text-blue-600" size={24} />
                <span className="font-semibold">Fake Friends</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                <Briefcase className="text-blue-600" size={24} />
                <span className="font-semibold">Jobs (All Scams)</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                <Calendar className="text-blue-600" size={24} />
                <span className="font-semibold">Fake Events</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                <Tv className="text-blue-600" size={24} />
                <span className="font-semibold">Fake Videos</span>
              </div>
            </Card>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-6 space-y-4">
            <CreatePost onCreatePost={handleNewPost} user={user} />
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onLike={handleLike} />
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:col-span-3">
            <Card className="p-4">
              <h3 className="font-bold text-gray-600 mb-4">Sponsored (Definitely Not Scams)</h3>
              <div className="space-y-4">
                <div className="cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=300"
                    alt="Ad"
                    className="rounded-lg w-full mb-2"
                  />
                  <p className="font-semibold text-sm">Get Rich Quick!</p>
                  <p className="text-xs text-gray-600">Just send us all your money first!</p>
                </div>
                <div className="cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300"
                    alt="Ad"
                    className="rounded-lg w-full mb-2"
                  />
                  <p className="font-semibold text-sm">Hot Singles in Your Area!</p>
                  <p className="text-xs text-gray-600">They're all bots! 🤖</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;