
import React, { useState } from 'react';
import { X, Mail, Lock, User, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'login' | 'register';
  onAuthSuccess: (username: string) => void;
}

const AuthModals: React.FC<AuthModalProps> = ({ isOpen, onClose, type, onAuthSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    onAuthSuccess(username || email.split('@')[0] || 'Player1337');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-md glass-panel border border-[#c8102e]/30 rounded-[2.5rem] p-8 md:p-10 overflow-hidden shadow-[0_0_50px_rgba(200,16,46,0.2)]">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#c8102e] rounded-2xl flex items-center justify-center mx-auto mb-4 red-glow">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-black font-heading tracking-tighter">
            {type === 'login' ? 'WELCOME BACK' : 'JOIN THE VORTEX'}
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            {type === 'login' ? 'Enter your credentials to continue' : 'Start your high-stakes journey today'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {type === 'register' && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-[#c8102e] outline-none transition-all"
                required
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-[#c8102e] outline-none transition-all"
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-[#c8102e] outline-none transition-all"
              required
            />
          </div>

          <button className="w-full py-4 bg-[#c8102e] text-white font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all red-glow mt-4">
            {type === 'login' ? 'LOG IN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <p className="text-center text-slate-500 text-xs mt-6">
          {type === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
          <button className="text-[#c8102e] font-bold hover:underline">
            {type === 'login' ? 'Sign Up' : 'Log In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModals;
