"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@godislove.app' && password === 'amen') {
      // Mock auth success
      localStorage.setItem('isAdmin', 'true');
      router.push('/admin');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-stone-100">
        <div className="text-center mb-8">
            <div className="w-12 h-12 bg-[#E6B65C]/10 text-[#D4A045] rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock size={20} />
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900">Admin Access</h1>
            <p className="text-stone-500 text-sm mt-2">Please enter your credentials to continue.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
            <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Email</label>
                <input 
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full p-3 rounded-lg border border-stone-200 focus:border-[#E6B65C] focus:ring-1 focus:ring-[#E6B65C] outline-none transition-all"
                    placeholder="admin@godislove.app"
                />
            </div>
            <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Password</label>
                <input 
                    type="password" 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full p-3 rounded-lg border border-stone-200 focus:border-[#E6B65C] focus:ring-1 focus:ring-[#E6B65C] outline-none transition-all"
                    placeholder="••••••••"
                />
            </div>
            
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}
            
            <button 
                type="submit"
                className="w-full py-3 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-colors shadow-lg"
            >
                Enter Dashboard
            </button>
        </form>
        
        <div className="mt-8 text-center">
            <a href="/" className="text-sm text-stone-400 hover:text-stone-600">Return to Site</a>
        </div>
      </div>
    </div>
  );
}