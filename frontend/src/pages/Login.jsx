import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, Lock, Mail } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) { alert("Invalid Credentials"); }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 font-sans">
      <div className="bg-white rounded-[3rem] p-10 w-full max-w-md shadow-2xl border border-white/5 relative">
        <div className="flex flex-col items-center mb-10">
          <div className="bg-rose-600 p-4 rounded-3xl mb-4 shadow-lg shadow-rose-200">
            <HeartPulse size={40} className="text-white animate-pulse" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">PulseGuard</h1>
          <p className="text-slate-400 font-bold text-[10px] tracking-[0.3em] uppercase mt-2 text-center leading-relaxed">Secure Biometric Terminal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-4 text-slate-400" size={20} />
            <input type="text" placeholder="EMAIL ADDRESS" className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-bold outline-none focus:border-rose-500 transition-all placeholder:text-slate-400" 
                onChange={e => setFormData({...formData, email: e.target.value})} required />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
            <input type="password" placeholder="PASSWORD" className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-bold outline-none focus:border-rose-500 transition-all placeholder:text-slate-400" 
                onChange={e => setFormData({...formData, password: e.target.value})} required />
          </div>

          <button className="w-full bg-rose-600 hover:bg-rose-500 text-white py-5 rounded-2xl font-black tracking-widest uppercase transition-all shadow-xl shadow-rose-100 active:scale-95">
            ACCESS TERMINAL
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 font-black text-[10px] uppercase tracking-widest">
            New User? <button onClick={() => navigate('/register')} className="text-rose-500 hover:underline ml-1">Create Account</button>
        </p>
      </div>
    </div>
  );
}