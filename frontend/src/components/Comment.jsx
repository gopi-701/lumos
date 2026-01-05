import React, { useState } from 'react';
import CommentForm from './CommentForm';

const Comment = ({ comment, postId, addComment }) => {
  const [isReplying, setIsReplying] = useState(false);

  // Generate a consistent color for the avatar based on the first letter
  const getAvatarColor = (char) => {
    const colors = [
        'from-cyan-500 to-blue-600',
        'from-purple-500 to-pink-600',
        'from-emerald-500 to-teal-600',
        'from-orange-500 to-red-600'
    ];
    const index = char.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const handleReplySubmit = (text, parentId) => {
    addComment(text, parentId);
    setIsReplying(false);
  };

  return (
    <div className="group animate-fade-in-up">
      <div className="flex gap-4">
        <div className="flex-shrink-0">
           <img 
             src={`https://api.dicebear.com/7.x/bottts/svg?seed=${comment._id}`} 
             alt="Avatar" 
             className="w-10 h-10 rounded-xl shadow-lg shadow-black/20 bg-slate-800"
           />
        </div>
        
        <div className="flex-1">
          <div className="glass-card p-5 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl border border-white/5 relative">
            <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">{comment.text}</p>
            
            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                    <span>{new Date(comment.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    <span>•</span>
                    <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                </div>
                <button
                    onClick={() => setIsReplying(!isReplying)}
                    className="text-xs font-bold text-cyan-500 hover:text-cyan-400 transition-colors flex items-center gap-1 uppercase tracking-wide"
                >
                    {isReplying ? (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            Close
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                            Reply
                        </>
                    )}
                </button>
            </div>
          </div>

          {isReplying && (
            <div className="mt-4 pl-2 animate-slide-down">
               <CommentForm
                postId={postId}
                parentCommentId={comment._id}
                onSubmit={handleReplySubmit}
                onCancel={() => setIsReplying(false)}
              />
            </div>
          )}

          {/* Threaded Visuals */}
          {comment.children && comment.children.length > 0 && (
            <div className="mt-4 flex">
               {/* Neon Thread Line */}
               <div className="w-8 border-l-2 border-slate-700/50  ml-5 mr-4 relative">
                   {/* Glowing dot */}
                   <div className="absolute top-8 -left-[5px] w-2 h-2 rounded-full bg-cyan-900 ring-4 ring-slate-900 border border-cyan-500/50"></div>
               </div>
               
               <div className="flex-1 space-y-6">
                  {comment.children.map((childComment) => (
                    <Comment
                      key={childComment._id}
                      comment={childComment}
                      postId={postId}
                      addComment={addComment}
                    />
                  ))}
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Comment;
