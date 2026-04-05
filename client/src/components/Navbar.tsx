'use client';

import { useRouter } from 'next/navigation';
import { LogOut, Layout } from 'lucide-react';
import { motion } from 'framer-motion';
import TaskForm from './TaskForm';

export default function Navbar({ onTaskCreated }: { onTaskCreated?: () => void }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <nav className="fixed top-8 left-0 right-0 z-50 px-12 transition-all">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto glass-pane px-12 py-7 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-white/10"
      >
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20">
            <Layout className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400 tracking-tight">
            TaskHub
          </span>
        </div>

        {/* Action Section */}
        <div className="flex items-center gap-8">
          <TaskForm onTaskCreated={onTaskCreated || (() => {})} minimal={true} />
          
          <div className="h-8 w-px bg-white/10 mx-2 hidden md:block" />

          <button
            onClick={handleLogout}
            className="flex items-center gap-4 text-slate-400 hover:text-white transition-colors font-semibold text-sm group"
          >
            <span className="hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity duration-300">Sign out</span>
            <div className="p-2.5 rounded-full hover:bg-white/10 transition-all border border-transparent hover:border-white/10">
              <LogOut className="w-5 h-5" />
            </div>
          </button>
        </div>
      </motion.div>
    </nav>
  );
}
