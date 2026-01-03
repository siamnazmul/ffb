import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Separator } from './ui/separator';

const PostCard = ({ post, onLike }) => {
  return (
    <Card className="overflow-hidden">
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={post.avatar}
            alt={post.author}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h3 className="font-semibold">{post.author}</h3>
            <p className="text-xs text-gray-600">{post.timestamp}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal size={20} />
        </Button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-base">{post.content}</p>
      </div>

      {/* Post Image */}
      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="w-full max-h-96 object-cover"
        />
      )}

      {/* Stats */}
      <div className="px-4 py-2 flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#1877f2' }}>
            <ThumbsUp size={12} className="text-white" />
          </div>
          <span>{post.likes.toLocaleString()}</span>
        </div>
        <div className="flex gap-4">
          <span>{post.comments} fake comments</span>
          <span>{post.shares} fake shares</span>
        </div>
      </div>

      <Separator />

      {/* Action Buttons */}
      <div className="px-2 py-1 flex items-center justify-around">
        <Button
          variant="ghost"
          className="flex-1 hover:bg-gray-100 gap-2"
          onClick={() => onLike(post.id)}
        >
          <ThumbsUp size={20} />
          <span className="font-semibold">Like</span>
        </Button>
        <Button variant="ghost" className="flex-1 hover:bg-gray-100 gap-2">
          <MessageCircle size={20} />
          <span className="font-semibold">Comment</span>
        </Button>
        <Button variant="ghost" className="flex-1 hover:bg-gray-100 gap-2">
          <Share2 size={20} />
          <span className="font-semibold">Share</span>
        </Button>
      </div>
    </Card>
  );
};

export default PostCard;