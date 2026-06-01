import React from 'react';
import { ArrowLeft, FileText, Download, Heart, ShieldAlert, User, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Report() {
  const navigate = useNavigate();
  
  // Fetch real data from the system memory
  const user = JSON.parse(localStorage.getItem('user') || '{"name":"Commander"}');
  const lastBpm = localStorage.getItem('lastBpm') || "N/A";
  const lastStress = localStorage.getItem('lastStress') || "N/A";
  const lastSymptoms = JSON.parse(localStorage.getItem('lastSymptoms') || '[]');

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 lg:p-12 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        {/* Navigation */}
        <button 
          onClick={() => navigate('/dashboard')} 
          className="flex items-center gap-2 text-slate-400 mb-8 font-bold hover:text-slate-900 transition-all print:hidden"
        >
          <ArrowLeft size={20}/> Back to Terminal
        </button>

        {/* The Paper Document */}
        <div className="bg-white rounded-[1rem] shadow-2xl p-16 border border-slate-200 relative overflow-hidden print:shadow-none print:border-none">
          
          {/* Subtle Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
            <Heart size={500} fill="red" />
          </div>

          {/* Header */}
          <header className="flex justify-between items-start border-b-4 border-slate-900 pb-10 mb-10">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">PulseGuard Clinical Report</h1>
              <p className="text-slate-500 font-bold tracking-widest text-xs mt-2 uppercase">System Protocol: Biometric_Analysis_v4</p>
            </div>
            <div className="bg-rose-600 text-white p-4 rounded-xl font-black text-xl italic shadow-lg">P_G</div>
          </header>

          {/* Patient Info */}
          <div className="grid grid-cols-2 gap-12 mb-12 relative z-10">
            <div>
              <h3 className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-4">Patient Identity</h3>
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 p-3 rounded-full"><User size={24} className="text-slate-700"/></div>
                <div>
                    <p className="text-xl font-black text-slate-900">{user.name}</p>
                    <p className="text-sm font-bold text-slate-500">{user.email}</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <h3 className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-4">Report Timestamp</h3>
              <p className="text-lg font-black text-slate-900">{new Date().toLocaleDateString()}</p>
              <p className="text-sm font-bold text-slate-500 uppercase">{new Date().toLocaleTimeString()}</p>
            </div>
          </div>

          {/* Main Data Section */}
          <div className="space-y-8 relative z-10">
            {/* Neural Scan Results */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
               <h3 className="text-slate-900 font-black text-lg mb-6 flex items-center gap-3"><Activity className="text-rose-600" size={20}/> Neural Scan Summary</h3>
               <div className="grid grid-cols-3 gap-6 text-center">
                  <div className="border-r border-slate-200">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Detected BPM</p>
                    <p className="text-4xl font-black text-slate-900">{lastBpm}</p>
                  </div>
                  <div className="border-r border-slate-200">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Stress Level</p>
                    <p className={`text-xl font-black uppercase ${lastStress === 'Critical' ? 'text-rose-600' : 'text-emerald-500'}`}>{lastStress}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Analysis</p>
                    <p className="text-xl font-black text-slate-900 uppercase italic">Validated</p>
                  </div>
               </div>
            </div>

            {/* Symptom Log */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
               <h3 className="text-slate-900 font-black text-lg mb-6 flex items-center gap-3"><ShieldAlert className="text-rose-600" size={20}/> Physical Diagnostics</h3>
               <div className="flex flex-wrap gap-3">
                  {lastSymptoms.length > 0 ? lastSymptoms.map(s => (
                    <span key={s} className="bg-white border border-slate-200 px-5 py-2 rounded-full text-slate-700 font-black text-xs uppercase tracking-tight shadow-sm">{s}</span>
                  )) : <p className="text-slate-400 font-bold italic text-sm uppercase tracking-widest">No symptoms recorded in current session.</p>}
               </div>
            </div>
          </div>

          {/* Footer / Call to Action */}
          <footer className="mt-24 pt-10 border-t border-slate-100 text-center">
            <button 
                onClick={() => window.print()} 
                className="bg-slate-900 text-white px-12 py-5 rounded-2xl font-black flex items-center gap-3 mx-auto hover:bg-rose-600 transition-all shadow-xl active:scale-95 print:hidden"
            >
              <Download size={22}/> EXPORT SYSTEM PDF
            </button>
            <p className="text-slate-300 text-[10px] font-black mt-10 uppercase tracking-[0.4em]">PulseGuard AI Health Infrastructure // Secure Document</p>
          </footer>
        </div>
      </div>
    </div>
  );
}