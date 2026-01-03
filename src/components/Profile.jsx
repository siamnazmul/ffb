import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import PostCard from './PostCard';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Camera, MapPin, Briefcase, Home as HomeIcon, Heart, Calendar } from 'lucide-react';
import { FAKE_POSTS } from '../mock';

const Profile = ({ onLogout }) => {
  const [user, setUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);

  useEffect(() => {
    const userData = localStorage.getItem('fakebook_user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    // Filter posts by user or just show sample posts
    const savedPosts = localStorage.getItem('fakebook_posts');
    if (savedPosts) {
      const allPosts = JSON.parse(savedPosts);
      setUserPosts(allPosts.filter(post => post.author === user?.name).slice(0, 3));
    } else {
      setUserPosts(FAKE_POSTS.slice(0, 3));
    }
  }, [user?.name]);

  if (!user) return null;

  const handleLike = (postId) => {
    const updatedPosts = userPosts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    );
    setUserPosts(updatedPosts);
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar onLogout={onLogout} />
      
      <div className="max-w-5xl mx-auto pb-6">
        {/* Cover Photo */}
        <Card className="relative mt-4 mx-4 overflow-hidden">
          <div
            className="h-96 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 relative"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <Button
              className="absolute bottom-4 right-4"
              variant="secondary"
            >
              <Camera size={20} className="mr-2" />
              Edit Fake Cover Photo
            </Button>
          </div>
          
          {/* Profile Picture */}
          <div className="relative px-8 pb-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col md:flex-row md:items-end gap-4">
                <div className="relative -mt-16">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-40 h-40 rounded-full border-4 border-white"
                  />
                  <Button
                    size="icon"
                    className="absolute bottom-2 right-2 rounded-full"
                    style={{ backgroundColor: '#e4e6eb' }}
                  >
                    <Camera size={20} className="text-black" />
                  </Button>
                </div>
                <div className="mb-4">
                  <h1 className="text-3xl font-bold">{user.name}</h1>
                  <p className="text-gray-600">999 fake friends</p>
                </div>
              </div>
              <div className="flex gap-2 mb-4">
                <Button style={{ backgroundColor: '#1877f2', color: 'white' }}>
                  + Add Fake Story
                </Button>
                <Button variant="outline">Edit Fake Profile</Button>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4 mx-4">
          {/* Left Side - Intro */}
          <div className="lg:col-span-5">
            <Card className="p-4">
              <h2 className="text-xl font-bold mb-4">Fake Intro</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <Briefcase size={20} />
                  <span>CEO at <span className="font-semibold">Imaginary Corp</span></span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <HomeIcon size={20} />
                  <span>Lives in <span className="font-semibold">Nowhere, Fakeland</span></span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin size={20} />
                  <span>From <span className="font-semibold">Fantasy Island</span></span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Heart size={20} />
                  <span><span className="font-semibold">In a fake relationship</span></span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Calendar size={20} />
                  <span>Joined <span className="font-semibold">Never</span></span>
                </div>
              </div>
              <Button className="w-full mt-4" variant="outline">
                Edit Fake Details
              </Button>
            </Card>

            <Card className="p-4 mt-4">
              <h2 className="text-xl font-bold mb-4">Fake Photos</h2>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                  <div key={i} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={`https://images.unsplash.com/photo-${1500000000000 + i * 1000000}?w=200`}
                      alt={`Fake ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline">
                See All Fake Photos
              </Button>
            </Card>

            <Card className="p-4 mt-4">
              <h2 className="text-xl font-bold mb-4">Fake Friends</h2>
              <p className="text-gray-600 mb-3">999 fake friends</p>
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="text-center">
                    <img
                      src={`https://i.pravatar.cc/150?img=${i * 10}`}
                      alt={`Friend ${i}`}
                      className="w-full aspect-square rounded-lg mb-2"
                    />
                    <p className="text-sm font-semibold">Fake Friend {i}</p>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline">
                See All Fake Friends
              </Button>
            </Card>
          </div>

          {/* Right Side - Posts */}
          <div className="lg:col-span-7">
            <Card>
              <Tabs defaultValue="posts" className="w-full">
                <TabsList className="w-full justify-start rounded-none border-b h-14">
                  <TabsTrigger value="posts" className="px-6">Fake Posts</TabsTrigger>
                  <TabsTrigger value="about" className="px-6">Fake About</TabsTrigger>
                  <TabsTrigger value="friends" className="px-6">Fake Friends</TabsTrigger>
                  <TabsTrigger value="photos" className="px-6">Fake Photos</TabsTrigger>
                </TabsList>
                <TabsContent value="posts" className="p-4 space-y-4">
                  {userPosts.length > 0 ? (
                    userPosts.map((post) => (
                      <PostCard key={post.id} post={post} onLike={handleLike} />
                    ))
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      <p className="text-lg font-semibold">No fake posts yet!</p>
                      <p>Start spreading fake news now!</p>
                    </div>
                  )}
                </TabsContent>
                <TabsContent value="about" className="p-4">
                  <div className="text-center py-12 text-gray-500">
                    <p className="text-lg font-semibold">Everything about you is fake!</p>
                    <p>There's nothing real to show here.</p>
                  </div>
                </TabsContent>
                <TabsContent value="friends" className="p-4">
                  <div className="text-center py-12 text-gray-500">
                    <p className="text-lg font-semibold">All your friends are fake!</p>
                    <p>Just like your social life.</p>
                  </div>
                </TabsContent>
                <TabsContent value="photos" className="p-4">
                  <div className="text-center py-12 text-gray-500">
                    <p className="text-lg font-semibold">All your photos are stock images!</p>
                    <p>We borrowed them from Unsplash.</p>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;