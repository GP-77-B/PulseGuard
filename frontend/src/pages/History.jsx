import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, AlertCircle, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function History() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/auth/logs/${user.id}`);
        setLogs(res.data);
      } catch (err) { console.error(err); }
    };
    fetchLogs();
  }, [user.id]);

  return (
    <div className="min-h-screen bg-slate-900 p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-slate-500 mb-8 font-black uppercase tracking-widest text-xs hover:text-white transition-all"><ArrowLeft size={16}/> Return</button>
        <div className="glass p-10 rounded-[3rem] border border-white/5 shadow-2xl">
          <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-12">Emergency Records</h2>
          <div className="space-y-6">
            {logs.map((log, i) => (
              <div key={i} className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-rose-500/30 transition-all">
                <div className="flex gap-6 items-center">
                  <div className="bg-rose-500/10 p-4 rounded-3xl text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-all"><Activity size={32}/></div>
                  <div>
                    <div className="flex items-center gap-3 mb-1"><p className="font-black text-white text-xl uppercase italic">SOS Triggered</p></div>
                    <p className="text-xs text-slate-500 font-black mb-3">{new Date(log.created_at).toLocaleString()}</p>
                    <div className="flex flex-wrap gap-2">
                        {log.symptom_list?.split(', ').map(s => <span key={s} className="bg-white/5 px-3 py-1 rounded-lg text-[10px] text-slate-300 font-bold border border-white/5">{s}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}