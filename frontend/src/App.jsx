import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PostList from './components/PostList';
import PostView from './components/PostView';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0B0E14] text-slate-200 font-sans selection:bg-cyan-500/30">
        
        {/* Abstract Background Blobs */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] opacity-30 animate-pulse-slow"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/20 rounded-full blur-[120px] opacity-30 animate-pulse-slow animation-delay-2000"></div>
        </div>

        <nav className="sticky top-0 z-50 glass-panel border-b-0 mb-8">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <Link to="/" className="flex items-center gap-3 group relative">
                 <div className="relative">
                   <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur opacity-40 group-hover:opacity-100 transition duration-500"></div>
                   <div className="relative w-10 h-10 bg-slate-900 border border-white/10 rounded-xl flex items-center justify-center text-cyan-400 font-bold text-xl group-hover:scale-105 transition-transform duration-300">
                     L
                   </div>
                 </div>
                 <span className="text-2xl font-bold text-white tracking-tight">
                   Lumos
                   <span className="text-cyan-500">.</span>
                 </span>
              </Link>
            </div>
          </div>
        </nav>

        <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <Routes>
            <Route path="/" element={<PostList />} />
            <Route path="/posts/:id" element={<PostView />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
