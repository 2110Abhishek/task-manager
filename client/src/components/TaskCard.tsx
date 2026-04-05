'use client';

import { useState } from 'react';
import { Clock, CheckCircle2, Circle, Trash2, Calendar } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
  createdAt: string;
}

export default function TaskCard({ task, onDelete }: { task: Task; onDelete: (id: string) => void }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="tilt-card relative group"
    >
      <div className="glass-pane p-6 h-full flex flex-col justify-between border-white/5 group-hover:border-white/20 transition-colors">
        {/* Background Glow */}
        <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500/20 to-purple-600/20 rounded-[28px] opacity-0 group-hover:opacity-100 transition duration-500 blur-xl" />
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-indigo-300 transition-colors line-clamp-2">
              {task.title}
            </h3>
            <button 
              onClick={() => onDelete(task.id)}
              className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
          
          <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 font-medium mb-6">
            {task.description || "No description provided."}
          </p>
        </div>

        <div className="relative z-10 pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(task.createdAt)}</span>
          </div>

          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
            task.status === 'COMPLETED' 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
              : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
          }`}>
            {task.status === 'COMPLETED' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
            <span>{task.status}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
