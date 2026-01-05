import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import Comment from './Comment';
import CommentForm from './CommentForm';

const PostView = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postRes = await axios.get(`http://localhost:5001/posts/${id}`);
        const commentsRes = await axios.get(`http://localhost:5001/comments/${id}`);
        setPost(postRes.data);
        setComments(commentsRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching details:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const addComment = async (text, parentCommentId = null) => {
    try {
      await axios.post('http://localhost:5001/comments', {
        text,
        postId: id,
        parentCommentId,
      });
      const response = await axios.get(`http://localhost:5001/comments/${id}`);
      setComments(response.data);
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  if (loading) return (
      <div className="flex justify-center items-center h-[50vh]">
          <div className="relative w-12 h-12">
            <div className="absolute top-0 left-0 w-full h-full border-4 border-cyan-500/30 rounded-full"></div>
            <div className="absolute top-0 left-0 w-full h-full border-4 border-t-cyan-500 rounded-full animate-spin"></div>
          </div>
      </div>
  );
  
  if (!post) return <div className="text-center mt-20 text-slate-500 text-xl font-light">404 • Post Lost in Space</div>;

  return (
    <div className="pb-20 fade-in">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-cyan-400 mb-8 transition-colors group">
        <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-cyan-900/30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
        </span>
        Back to Discussions
      </Link>
      
      <article className="glass-panel p-8 md:p-10 rounded-3xl mb-12 relative overflow-hidden">
        {/* Glow effect behind title */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]"></div>

        <header className="mb-8 relative z-10">
           <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6 text-shadow-lg">
             {post.title}
           </h1>
           <div className="flex items-center gap-4 text-sm text-slate-400 border-b border-white/5 pb-8">
              <img 
                src={`https://api.dicebear.com/7.x/bottts/svg?seed=${post._id}`} 
                alt="Author" 
                className="w-10 h-10 rounded-xl shadow-lg bg-slate-800"
              />
              <div>
                  <div className="text-slate-200 font-medium">Anonymous Author</div>
                  <time className="text-slate-500">{new Date(post.createdAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</time>
              </div>
           </div>
        </header>
        
        <div className="prose prose-invert prose-lg max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </div>
      </article>

      <section className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
            <h3 className="text-2xl font-bold text-white">
               Comments
            </h3>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-cyan-400 text-xs font-bold border border-cyan-500/20 shadow-lg shadow-cyan-900/20">
                {comments.reduce((acc, c) => acc + 1 + countChildren(c), 0)}
            </span>
        </div>
        
        <div className="glass-card p-6 rounded-2xl mb-10 border border-cyan-500/20 shadow-lg shadow-cyan-900/10 bg-gradient-to-b from-slate-800/50 to-slate-900/80">
            <h4 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                Join the discussion
            </h4>
            <CommentForm postId={id} onSubmit={addComment} />
        </div>

        <div className="space-y-8">
          {comments.map((comment) => (
            <Comment
              key={comment._id}
              comment={comment}
              postId={id}
              addComment={addComment}
            />
          ))}
          {comments.length === 0 && (
            <div className="text-center py-20 bg-slate-900/30 rounded-2xl border border-slate-800 border-dashed">
                <div className="text-slate-500 text-lg mb-2">Silence in the void...</div>
                <p className="text-slate-600 text-sm">Be the spark that starts the conversation.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const countChildren = (comment) => {
    if (!comment.children || comment.children.length === 0) return 0;
    return comment.children.length + comment.children.reduce((acc, c) => acc + countChildren(c), 0);
};

export default PostView;
