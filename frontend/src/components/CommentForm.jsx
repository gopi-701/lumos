import React, { useState } from 'react';

const CommentForm = ({ postId, parentCommentId, onSubmit, onCancel }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text, parentCommentId);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className="relative">
        <textarea
            className="w-full p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:bg-slate-900 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none text-slate-200 placeholder-slate-600"
            rows={parentCommentId ? "3" : "4"}
            placeholder={parentCommentId ? "Write a reply..." : "Share your thoughts on this..."}
            value={text}
            onChange={(e) => setText(e.target.value)}
        />
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
             {onCancel && (
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-white bg-transparent hover:bg-slate-800 rounded-lg transition-colors"
                >
                    Cancel
                </button>
             )}
             <button
                type="submit"
                disabled={!text.trim()}
                className="px-4 py-1.5 bg-cyan-600 text-white text-xs font-bold rounded-lg shadow-lg hover:bg-cyan-500 hover:shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95"
            >
                {parentCommentId ? "Reply" : "Post Comment"}
            </button>
        </div>
      </div>
    </form>
  );
};

export default CommentForm;
