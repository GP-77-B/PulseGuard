import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, ArrowLeft, User, Mail, Lock, Phone } from 'lucide-react';

export default function Register() {
    const [formData, setFormData] = useState({ full_name: '', email: '', password: '', phone: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert("Registration Successful!");
            navigate('/login');
        } catch (err) {
            alert("Registration Failed: Check if email already exists.");
        } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6">
            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-10 relative overflow-hidden">
                <button onClick={() => navigate('/login')} className="absolute top-8 left-8 text-slate-400 hover:text-rose-600 transition"><ArrowLeft size={24} /></button>

                <div className="flex flex-col items-center mb-10">
                    <div className="bg-rose-50 p-4 rounded-3xl mb-4"><HeartPulse size={40} className="text-rose-600" /></div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic">Join PulseGuard</h1>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* FULL NAME */}
                    <div className="relative">
                        <User className="absolute left-4 top-4 text-slate-400" size={20} />
                        <input type="text" placeholder="FULL NAME" className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-bold outline-none focus:border-rose-500 transition-all placeholder:text-slate-400" 
                            onChange={(e) => setFormData({...formData, full_name: e.target.value})} required />
                    </div>

                    {/* EMAIL */}
                    <div className="relative">
                        <Mail className="absolute left-4 top-4 text-slate-400" size={20} />
                        <input type="email" placeholder="EMAIL ADDRESS" className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-bold outline-none focus:border-rose-500 transition-all placeholder:text-slate-400" 
                            onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                    </div>

                    {/* PASSWORD */}
                    <div className="relative">
                        <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
                        <input type="password" placeholder="CREATE PASSWORD" className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-bold outline-none focus:border-rose-500 transition-all placeholder:text-slate-400" 
                            onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                    </div>

                    {/* PHONE */}
                    <div className="relative">
                        <Phone className="absolute left-4 top-4 text-slate-400" size={20} />
                        <input type="text" placeholder="PHONE (+91...)" className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-bold outline-none focus:border-rose-500 transition-all placeholder:text-slate-400" 
                            onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                    </div>
                    
                    <button type="submit" disabled={loading} className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-rose-600 transition-all uppercase tracking-widest">
                        {loading ? "SYNCING..." : "SIGN UP NOW"}
                    </button>
                </form>
                <p className="mt-8 text-center text-slate-500 font-bold text-[10px] uppercase tracking-widest">Already protected? <span onClick={() => navigate('/login')} className="text-rose-600 cursor-pointer hover:underline">Login here</span></p>
            </div>
        </div>
    );
}