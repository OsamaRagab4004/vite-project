import React, { useState } from 'react';

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  avatar?: string;
}

interface Post {
  id: string;
  author: string;
  avatar?: string;
  content: string;
  tags: string[];
  timestamp: string;
  upvotes: number;
  isUpvoted: boolean;
  comments: Comment[];
}

const PostsPage: React.FC = () => {
  const [newPost, setNewPost] = useState('');
  const [showCommentInput, setShowCommentInput] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');

  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      author: 'Sarah Johnson',
      avatar: '👩‍💻',
      content: 'Just finished implementing the new authentication system! The security improvements are looking great. Who wants to help with testing?',
      tags: ['authentication', 'security', 'testing'],
      timestamp: '2 hours ago',
      upvotes: 12,
      isUpvoted: true,
      comments: [
        {
          id: '1',
          author: 'Mike Chen',
          content: 'Great work! I can help with the testing. When do you want to start?',
          timestamp: '1 hour ago'
        },
        {
          id: '2',
          author: 'Emma Wilson',
          content: 'This is exactly what we needed. The security audit will be much easier now.',
          timestamp: '45 minutes ago'
        }
      ]
    },
    {
      id: '2',
      author: 'Alex Rodriguez',
      avatar: '🧑‍🎨',
      content: 'Check out the new design mockups for the dashboard! I\'ve focused on improving the user experience and making the interface more intuitive.',
      tags: ['design', 'ui-ux', 'dashboard'],
      timestamp: '4 hours ago',
      upvotes: 8,
      isUpvoted: false,
      comments: [
        {
          id: '3',
          author: 'Lisa Park',
          content: 'Love the color scheme! The contrast is much better now.',
          timestamp: '3 hours ago'
        }
      ]
    },
    {
      id: '3',
      author: 'David Kim',
      avatar: '👨‍💼',
      content: 'Team meeting tomorrow at 10 AM. We\'ll be discussing the Q4 roadmap and planning the next sprint. Please come prepared with your feature proposals.',
      tags: ['meeting', 'planning', 'roadmap'],
      timestamp: '6 hours ago',
      upvotes: 15,
      isUpvoted: true,
      comments: []
    }
  ]);

  const handleCreatePost = () => {
    if (newPost.trim()) {
      // Auto-generate tags from content keywords
      const contentWords = newPost.toLowerCase().split(/\s+/);
      const commonTags = ['work', 'project', 'team', 'meeting', 'design', 'development', 'testing', 'planning', 'review', 'update'];
      const autoTags = commonTags.filter(tag => 
        contentWords.some(word => word.includes(tag) || tag.includes(word))
      );
      
      const post: Post = {
        id: Date.now().toString(),
        author: 'You',
        avatar: '👤',
        content: newPost,
        tags: autoTags,
        timestamp: 'Just now',
        upvotes: 0,
        isUpvoted: false,
        comments: []
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  const handleUpvote = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            upvotes: post.isUpvoted ? post.upvotes - 1 : post.upvotes + 1,
            isUpvoted: !post.isUpvoted
          }
        : post
    ));
  };

  const handleAddComment = (postId: string) => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: 'You',
        content: newComment,
        timestamp: 'Just now'
      };
      setPosts(posts.map(post => 
        post.id === postId 
          ? { ...post, comments: [...post.comments, comment] }
          : post
      ));
      setNewComment('');
      setShowCommentInput(null);
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-900 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Create Post */}
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Create Post</h2>
          
          <div className="space-y-4">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="What's on your mind?"
              rows={3}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Tags will be automatically generated from your content
              </p>
              <button
                onClick={handleCreatePost}
                disabled={!newPost.trim()}
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post
              </button>
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              {/* Post Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center text-white text-xl">
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{post.author}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{post.timestamp}</p>
                </div>
              </div>

              {/* Post Content */}
              <div className="mb-4">
                <p className="text-slate-700 dark:text-slate-300 mb-3">{post.content}</p>
                
                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Post Actions */}
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => handleUpvote(post.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    post.isUpvoted
                      ? 'bg-primary/10 text-primary'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="material-icons-outlined text-sm">thumb_up</span>
                  <span className="text-sm font-medium">{post.upvotes}</span>
                </button>
                
                <button
                  onClick={() => setShowCommentInput(showCommentInput === post.id ? null : post.id)}
                  className="flex items-center gap-2 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <span className="material-icons-outlined text-sm">comment</span>
                  <span className="text-sm font-medium">{post.comments.length}</span>
                </button>
              </div>

              {/* Comments */}
              {post.comments.length > 0 && (
                <div className="space-y-3 mb-4">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="w-8 h-8 bg-slate-300 dark:bg-slate-600 rounded-full flex items-center justify-center text-sm">
                        👤
                      </div>
                      <div className="flex-1 bg-slate-50 dark:bg-slate-700 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm text-slate-900 dark:text-white">
                            {comment.author}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {comment.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment Input */}
              {showCommentInput === post.id && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-slate-300 dark:bg-slate-600 rounded-full flex items-center justify-center text-sm">
                    👤
                  </div>
                  <div className="flex-1 flex gap-2">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Write a comment..."
                      className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      disabled={!newComment.trim()}
                      className="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Post
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {posts.length === 0 && (
          <div className="text-center py-12">
            <span className="material-icons-outlined text-slate-300 dark:text-slate-600 text-6xl mb-4">
              article
            </span>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              No posts yet
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Be the first to share something with the room!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostsPage;