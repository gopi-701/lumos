import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:5001/posts');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const createPost = async (e) => {
    e.preventDefault();
    if (!newPostTitle || !newPostContent) return;
    try {
      await axios.post('http://localhost:5001/posts', {
        title: newPostTitle,
        content: newPostContent,
      });
      setNewPostTitle('');
      setNewPostContent('');
      setIsCreating(false);
      fetchPosts();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
           <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">
             Community <br/>
             <span className="text-gradient">Discussions</span>
           </h2>
           <p className="text-slate-400 text-lg max-w-2xl">
             Join the conversation. Share your ideas, ask questions, and connect with other developers.
           </p>
        </div>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 active:scale-95 transition-all duration-300"
        >
          {isCreating ? 'Cancel' : 'Start Discussion'}
        </button>
      </div>
      
      {isCreating && (
        <div className="mb-12 p-1 rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 animate-slide-down">
          <div className="bg-slate-950 rounded-xl p-8 border border-white/5">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                Draft New Post
            </h3>
            <form onSubmit={createPost}>
                <input
                type="text"
                placeholder="Title your discussion..."
                className="w-full p-4 mb-4 bg-slate-900/50 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all font-medium text-lg"
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                autoFocus
                />
                <textarea
                placeholder="What's on your mind?"
                rows="5"
                className="w-full p-4 mb-6 bg-slate-900/50 border border-slate-800 rounded-xl text-slate-300 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                />
                <div className="flex justify-end">
                <button
                    type="submit"
                    className="px-8 py-3 bg-white text-slate-950 font-bold rounded-xl hover:bg-cyan-50 transition-colors"
                    disabled={!newPostTitle || !newPostContent}
                >
                    Publish Post
                </button>
                </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {posts.map((post) => (
          <Link 
            key={post._id} 
            to={`/posts/${post._id}`}
            className="group glass-card p-6 md:p-8 rounded-2xl block relative overflow-hidden"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:via-blue-500/5 group-hover:to-purple-500/5 transition-all duration-500"></div>

            <div className="relative z-10 flex justify-between items-start gap-4">
               <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-200 group-hover:text-cyan-400 transition-colors mb-3">
                    {post.title}
                  </h3>
                  <p className="text-slate-400 line-clamp-2 leading-relaxed text-base">
                    {post.content}
                  </p>
               </div>
               <div className="hidden sm:flex flex-col items-end gap-2">
                 <span className="text-xs font-medium text-slate-500 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-white/5">
                   {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                 </span>
                 <span className="text-indigo-400 group-hover:translate-x-1 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                 </span>
               </div>
            </div>
          </Link>
        ))}
        {posts.length === 0 && (
            <div className="text-center py-24 glass-card rounded-2xl border-dashed border-slate-700">
                <p className="text-slate-500 text-lg">No discussions found in the void.</p>
                <button onClick={() => setIsCreating(true)} className="mt-4 text-cyan-400 font-medium hover:underline">Start the first one</button>
            </div>
        )}
      </div>
    </div>
  );
};

export default PostList;
