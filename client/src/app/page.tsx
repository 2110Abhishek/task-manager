'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import TaskCard from '@/components/TaskCard';
import TaskForm from '@/components/TaskForm';
import { Search, Filter, Loader2, Sparkles, Orbit, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
  createdAt: string;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const router = useRouter();

  const fetchTasks = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/tasks?status=${statusFilter}&search=${search}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('token');
        router.push('/login');
        return;
      }

      if (!res.ok) {
        throw new Error('Failed to fetch tasks');
      }

      const data = await res.json();
      setTasks(data.tasks || []);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [router, statusFilter, search]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchTasks();
    } else {
      router.push('/login');
    }
  }, [fetchTasks, router]);

  const deleteTask = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      if (res.ok) fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#00020a] overflow-hidden">
      <Navbar onTaskCreated={fetchTasks} />
      <div className="mesh-bg" />
      
      {/* Main App Container */}
      <main className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-12 pb-12 overflow-hidden relative">
        <div className="h-56 shrink-0" /> {/* Extra Large Spacer for Floating Navbar */}

        {/* Controls Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-pane p-4 mb-12 flex flex-col md:flex-row gap-6 items-center shadow-2xl border-white/5 shrink-0"
        >
          <div className="relative flex-1 group w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="text"
              placeholder="Search missions..."
              className="glass-input w-full pl-11 py-2.5 text-sm bg-white/[0.02]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Filter className="w-4 h-4 text-slate-500 hidden md:block" />
            <select
              className="glass-input bg-white/[0.02] cursor-pointer py-2.5 text-sm min-w-[140px]"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All States</option>
              <option value="PENDING">Pending</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>
        </motion.div>

        {/* Scrollable Task Area */}
        <div className="flex-1 overflow-y-auto pr-2 -mr-2 scrollbar-thin">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
              <p className="text-slate-500 font-bold tracking-widest text-[10px] uppercase">Syncing Uplink...</p>
            </div>
          ) : tasks.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6"
            >
              <AnimatePresence mode="popLayout">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} onDelete={deleteTask} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-pane h-full flex flex-col items-center justify-center text-center space-y-4 border-dashed border-white/10"
            >
              <div className="p-4 bg-white/5 rounded-full">
                <Sparkles className="w-10 h-10 text-slate-700" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">No active missions</h3>
                <p className="text-slate-500 text-sm font-medium">Add a task to begin your deployment.</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Background Decorative Elements */}
      <div className="fixed top-1/4 -left-64 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 -right-64 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
