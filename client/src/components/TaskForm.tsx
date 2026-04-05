'use client';

import { useState } from 'react';
import { X, Plus, Rocket, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TaskForm({ onTaskCreated, minimal = false }: { onTaskCreated: () => void, minimal?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ title, description }),
      });
      if (res.ok) {
        setTitle('');
        setDescription('');
        setIsOpen(false);
        onTaskCreated();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={minimal 
          ? "btn-3d py-2.5 px-6 text-sm flex items-center gap-2" 
          : "btn-3d px-10 py-5 text-xl mb-12 shadow-indigo-500/40 hover:shadow-indigo-500/60"
        }
      >
        <Plus className={minimal ? "w-4 h-4" : "w-7 h-7"} />
        <span>Create Task</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass-pane w-full max-w-lg p-10 relative z-10 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
              
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-500/20 rounded-xl">
                    <Sparkles className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h2 className="text-3xl font-black text-white glow-text tracking-tight italic">New Mission</h2>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-slate-500 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-3">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Title</label>
                  <input
                    type="text"
                    required
                    className="glass-input w-full text-lg"
                    placeholder="What's the goal?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Description</label>
                  <textarea
                    className="glass-input w-full min-h-[140px] resize-none text-base leading-relaxed"
                    placeholder="Add some context..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 px-6 py-4 rounded-2xl bg-white/5 text-slate-300 font-bold hover:bg-white/10 hover:text-white transition-all border border-white/5 active:scale-95"
                  >
                    Discard
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-3d flex-[1.5] py-4"
                  >
                    {loading ? "Launching..." : "Launch Task"}
                    <Rocket className="w-5 h-5 ml-1" />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
