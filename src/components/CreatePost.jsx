import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Image, Smile, Video } from 'lucide-react';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

const CreatePost = ({ onCreatePost, user }) => {
  const [postContent, setPostContent] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handlePost = () => {
    if (!postContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: user?.name || 'Anonymous',
      avatar: user?.avatar || 'https://i.pravatar.cc/150?img=1',
      timestamp: 'Just now',
      content: postContent,
      likes: Math.floor(Math.random() * 100),
      comments: Math.floor(Math.random() * 50),
      shares: Math.floor(Math.random() * 20)
    };

    onCreatePost(newPost);
    setPostContent('');
    setIsOpen(false);
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-3 mb-4">
        {user && (
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full"
          />
        )}
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              className="flex-1 justify-start text-gray-500 bg-gray-100 hover:bg-gray-200 rounded-full h-10"
            >
              What fake news are you spreading today?
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>Create Fake Post</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {user && (
                <div className="flex items-center gap-3">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <span className="font-semibold">{user.name}</span>
                </div>
              )}
              <Textarea
                placeholder="Write some fake news, conspiracy theory, or just lie about your life..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                className="min-h-32 text-base resize-none border-0 focus:ring-0"
              />
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Image size={20} className="text-green-600 mr-2" />
                  Fake Photo
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Video size={20} className="text-red-600 mr-2" />
                  Fake Video
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Smile size={20} className="text-yellow-600 mr-2" />
                  Fake Feeling
                </Button>
              </div>
              <Button
                onClick={handlePost}
                className="w-full"
                style={{ backgroundColor: '#1877f2', color: 'white' }}
                disabled={!postContent.trim()}
              >
                Post Your Lies
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <div className="flex items-center justify-around mt-4">
        <Button variant="ghost" className="flex-1 gap-2">
          <Video size={20} className="text-red-600" />
          <span className="text-gray-600 font-semibold">Fake Live</span>
        </Button>
        <Button variant="ghost" className="flex-1 gap-2">
          <Image size={20} className="text-green-600" />
          <span className="text-gray-600 font-semibold">Fake Photo</span>
        </Button>
        <Button variant="ghost" className="flex-1 gap-2">
          <Smile size={20} className="text-yellow-600" />
          <span className="text-gray-600 font-semibold">Fake Feeling</span>
        </Button>
      </div>
    </Card>
  );
};

export default CreatePost;