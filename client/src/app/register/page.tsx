'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { UserPlus, Loader2, Sparkles, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:5000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');

      router.push('/login');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 relative overflow-hidden bg-[#00020a]">
      <div className="mesh-bg" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="glass-pane w-full max-w-md p-10 relative z-10 shadow-2xl border-white/5"
      >
        <div className="flex flex-col items-center mb-0">
          <motion.div 
            initial={{ rotate: 10 }}
            animate={{ rotate: 0 }}
            className="p-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl mb-6 shadow-xl shadow-purple-500/20"
          >
            <UserPlus className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl font-black text-white glow-text tracking-tight italic">Create Account</h1>
          <p className="text-slate-400 mt-3 text-center font-semibold text-sm uppercase tracking-wider leading-none">Start your productivity journey</p>
        </div>

        <div className="h-2" />

        <form onSubmit={handleSubmit} className="mt-0 space-y-4">
          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl text-xs font-bold text-center"
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Email Address</label>
              <input
                type="email"
                required
                className="glass-input w-full"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Password</label>
              <input
                type="password"
                required
                className="glass-input w-full"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-3d w-full mt-8 py-4 group"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                <Rocket className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                <span>Begin Journey</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-2 text-center text-slate-500 font-bold text-sm">
          Already a member?{' '}
          <Link href="/login" className="text-indigo-400 hover:text-indigo-300 transition-colors underline underline-offset-8 decoration-indigo-500/30 hover:decoration-indigo-500">
            Sign in
          </Link>
        </p>
      </motion.div>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 -right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 -left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
}
